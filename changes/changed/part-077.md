# Changed — Bundle Modifications Report (Part 077 / 172)

- **Updated at**: `2027-01-01T22:02 JST`
- **Part**: `77 / 172` (**405** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 076](part-076.md) · [Part 078 →](part-078.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/371.js` (emduab.0f45d2ca → uvb2m.710711b0 · continued)

- **File**: `bundles/bloxd.io/chunks/js/371.js` (5481 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2)

#### 2782. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102875` → after: `L102875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102875) · [Before (L102875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102875)

```diff
-         fixIds: [EMU],
+         fixIds: [INC],
```

#### 2783. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102882-L102885` → after: `L102882-L102885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102882-L102885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102882-L102885) · [Before (L102882-L102885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102882-L102885)

```diff
-           return RhU(jIU.ChangeTracker.with(UU, (XU => {
-             IhU(UU, cMU, (UU => {
-               const dU = XMU(pU, UU.file, xh(UU.start, UU.length));
-               if (dU && vl(cU, Vy(dU.declaration))) return dMU(XU, pU, aU, EU, UU.file, dU)
+           return HGC(mbC.ChangeTracker.with(CC, (cC => {
+             bGC(CC, wNC, (CC => {
+               const gC = cNC(FC, CC.file, RG(CC.start, CC.length));
+               if (gC && pa(wC, fs(gC.declaration))) return gNC(cC, FC, zC, IC, CC.file, gC)
```

#### 2784. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102890-L102894` → after: `L102890-L102894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102890-L102894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102890-L102894) · [Before (L102890-L102894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102890-L102894)

```diff
-       var hMU = "fixOverrideModifier",
-         DMU = "fixAddOverrideModifier",
-         vMU = "fixRemoveOverrideModifier",
-         AMU = [eH.This_member_cannot_have_an_override_modifier_because_it_is_not_declared_in_the_base_class_0.code, eH.This_member_cannot_have_an_override_modifier_because_its_containing_class_0_does_not_extend_another_class.code, eH.This_member_must_have_an_override_modifier_bec … [truncated]
-         nMU = {
+       var GNC = "fixOverrideModifier",
+         vNC = "fixAddOverrideModifier",
+         pNC = "fixRemoveOverrideModifier",
+         nNC = [By.This_member_cannot_have_an_override_modifier_because_it_is_not_declared_in_the_base_class_0.code, By.This_member_cannot_have_an_override_modifier_because_its_containing_class_0_does_not_extend_another_class.code, By.This_member_must_have_an_override_modifier_bec … [truncated]
+         MNC = {
```

#### 2785. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102897` → after: `L102897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102897) · [Before (L102897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102897)

```diff
-             fixId: DMU,
+             fixId: vNC,
```

#### 2786. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102902` → after: `L102902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102902) · [Before (L102902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102902)

```diff
-             fixId: DMU,
+             fixId: vNC,
```

#### 2787. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102907` → after: `L102907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102907) · [Before (L102907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102907)

```diff
-             fixId: vMU,
+             fixId: pNC,
```

#### 2788. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102912` → after: `L102912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102912) · [Before (L102912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102912)

```diff
-             fixId: vMU,
+             fixId: pNC,
```

#### 2789. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102917` → after: `L102917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102917) · [Before (L102917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102917)

```diff
-             fixId: DMU,
+             fixId: vNC,
```

#### 2790. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102922` → after: `L102922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102922) · [Before (L102922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102922)

```diff
-             fixId: DMU,
+             fixId: vNC,
```

#### 2791. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102927` → after: `L102927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102927) · [Before (L102927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102927)

```diff
-             fixId: DMU,
+             fixId: vNC,
```

#### 2792. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102932` → after: `L102932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102932) · [Before (L102932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102932)

```diff
-             fixId: vMU,
+             fixId: pNC,
```

#### 2793. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102937` → after: `L102937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102937) · [Before (L102937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102937)

```diff
-             fixId: vMU,
+             fixId: pNC,
```

#### 2794. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102942` → after: `L102942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102942) · [Before (L102942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102942)

```diff
-       function MMU(UU, pU, aU, EU) {
+       function NNC(CC, FC, zC, IC) {
```

#### 2795. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102949` → after: `L102949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102949) · [Before (L102949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102949)

```diff
-             return KMU(UU, pU.sourceFile, EU);
+             return iNC(CC, FC.sourceFile, IC);
```

#### 2796. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102954` → after: `L102954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102954) · [Before (L102954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102954)

```diff
-             return VMU(UU, pU.sourceFile, EU);
+             return tNC(CC, FC.sourceFile, IC);
```

#### 2797. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102960-L102961` → after: `L102960-L102961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102960-L102961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102960-L102961) · [Before (L102960-L102961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102960-L102961)

```diff
-       function KMU(UU, pU, aU) {
-         const EU = CMU(pU, aU);
+       function iNC(CC, FC, zC) {
+         const IC = fNC(FC, zC);
```

#### 2798. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102977-L102978` → after: `L102977-L102978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102977-L102978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102977-L102978) · [Before (L102977-L102978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102977-L102978)

```diff
-       function VMU(UU, pU, aU) {
-         const EU = CMU(pU, aU);
+       function tNC(CC, FC, zC) {
+         const IC = fNC(FC, zC);
```

#### 2799. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102984` → after: `L102984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102984) · [Before (L102984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102984)

```diff
-       function bMU(UU) {
+       function JNC(CC) {
```

#### 2800. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L102999-L103001` → after: `L102999-L103001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R102999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L102999-L103001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L102999-L103001) · [Before (L102999-L103001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L102999-L103001)

```diff
-       function CMU(UU, pU) {
-         const aU = wh(P0(UU, pU), (UU => EA(UU) ? "quit" : bMU(UU)));
-         return WE.assert(aU && bMU(aU)), aU
+       function fNC(CC, FC) {
+         const zC = jG(O1(CC, FC), (CC => Cn(CC) ? "quit" : JNC(CC)));
+         return PI.assert(zC && JNC(zC)), zC
```

#### 2801. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103003-L103004` → after: `L103003-L103004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103003-L103004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103003-L103004) · [Before (L103003-L103004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103003-L103004)

```diff
-       ThU({
-         errorCodes: AMU,
+       SGC({
+         errorCodes: nNC,
```

#### 2802. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103009` → after: `L103009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103009) · [Before (L103009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103009)

```diff
-           } = UU, EU = nMU[pU];
+           } = CC, IC = MNC[FC];
```

#### 2803. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103015-L103016` → after: `L103015-L103016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103015-L103016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103015-L103016) · [Before (L103015-L103016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103015-L103016)

```diff
-           } = EU, HU = jIU.ChangeTracker.with(UU, (EU => MMU(EU, UU, pU, aU.start)));
-           return [ChU(hMU, HU, cU, XU, dU)]
+           } = IC, yC = mbC.ChangeTracker.with(CC, (IC => NNC(IC, CC, FC, zC.start)));
+           return [fGC(GNC, yC, wC, cC, gC)]
```

#### 2804. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103018-L103019` → after: `L103018-L103019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103018-L103019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103018-L103019) · [Before (L103018-L103019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103018-L103019)

```diff
-         fixIds: [hMU, DMU, vMU],
-         getAllCodeActions: UU => PhU(UU, AMU, ((pU, aU) => {
+         fixIds: [GNC, vNC, pNC],
+         getAllCodeActions: CC => OGC(CC, nNC, ((FC, zC) => {
```

#### 2805. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103023-L103024` → after: `L103023-L103024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103023-L103024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103023-L103024) · [Before (L103023-L103024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103023-L103024)

```diff
-           } = aU, XU = nMU[EU];
-           XU && XU.fixId === UU.fixId && MMU(pU, UU, EU, cU)
+           } = zC, cC = MNC[IC];
+           cC && cC.fixId === CC.fixId && NNC(FC, CC, IC, wC)
```

#### 2806. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103027-L103028` → after: `L103027-L103028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103027-L103028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103027-L103028) · [Before (L103027-L103028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103027-L103028)

```diff
-       var rMU = "fixNoPropertyAccessFromIndexSignature",
-         TMU = [eH.Property_0_comes_from_an_index_signature_so_it_must_be_accessed_with_0.code];
+       var UNC = "fixNoPropertyAccessFromIndexSignature",
+         SNC = [By.Property_0_comes_from_an_index_signature_so_it_must_be_accessed_with_0.code];
```

#### 2807. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103030` → after: `L103030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103030) · [Before (L103030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103030)

```diff
-       function fMU(UU, pU, aU, EU) {
+       function PNC(CC, FC, zC, IC) {
```

#### 2808. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103036` → after: `L103036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103036) · [Before (L103036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103036)

```diff
-       function WMU(UU, pU) {
+       function WNC(CC, FC) {
```

#### 2809. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103039-L103041` → after: `L103039-L103041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103039-L103041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103039-L103041) · [Before (L103039-L103041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103039-L103041)

```diff
-       ThU({
-         errorCodes: TMU,
-         fixIds: [rMU],
+       SGC({
+         errorCodes: SNC,
+         fixIds: [UNC],
```

#### 2810. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103047-L103048` → after: `L103047-L103048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103047-L103048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103047-L103048) · [Before (L103047-L103048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103047-L103048)

```diff
-           } = UU, cU = WMU(pU, aU.start), XU = jIU.ChangeTracker.with(UU, (pU => fMU(pU, UU.sourceFile, cU, EU)));
-           return [bhU(rMU, XU, [eH.Use_element_access_for_0, cU.name.text], rMU, eH.Use_element_access_for_all_undeclared_properties)]
+           } = CC, wC = WNC(FC, zC.start), cC = mbC.ChangeTracker.with(CC, (FC => PNC(FC, CC.sourceFile, wC, IC)));
+           return [JGC(UNC, cC, [By.Use_element_access_for_0, wC.name.text], UNC, By.Use_element_access_for_all_undeclared_properties)]
```

#### 2811. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103050` → after: `L103050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103050) · [Before (L103050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103050)

```diff
-         getAllCodeActions: UU => PhU(UU, TMU, ((pU, aU) => fMU(pU, aU.file, WMU(aU.file, aU.start), UU.preferences)))
+         getAllCodeActions: CC => OGC(CC, SNC, ((FC, zC) => PNC(FC, zC.file, WNC(zC.file, zC.start), CC.preferences)))
```

#### 2812. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103052-L103053` → after: `L103052-L103053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103052-L103053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103052-L103053) · [Before (L103052-L103053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103052-L103053)

```diff
-       var qMU = "fixImplicitThis",
-         lMU = [eH.this_implicitly_has_type_any_because_it_does_not_have_a_type_annotation.code];
+       var VNC = "fixImplicitThis",
+         aNC = [By.this_implicitly_has_type_any_because_it_does_not_have_a_type_annotation.code];
```

#### 2813. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103055` → after: `L103055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103055) · [Before (L103055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103055)

```diff
-       function RMU(UU, pU, aU, EU) {
+       function HNC(CC, FC, zC, IC) {
```

#### 2814. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103066` → after: `L103066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103066) · [Before (L103066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103066)

```diff
-             if (cU && clU.Core.isSymbolReferencedInFile(cU, EU, pU, dU)) return;
+             if (wC && caC.Core.isSymbolReferencedInFile(wC, IC, FC, gC)) return;
```

#### 2815. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103072-L103073` → after: `L103072-L103073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103072-L103073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103072-L103073) · [Before (L103072-L103073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103072-L103073)

```diff
-       ThU({
-         errorCodes: lMU,
+       SGC({
+         errorCodes: aNC,
```

#### 2816. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103081-L103082` → after: `L103081-L103082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103081-L103082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103081-L103082) · [Before (L103081-L103082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103081-L103082)

```diff
-           const XU = jIU.ChangeTracker.with(UU, (UU => {
-             cU = RMU(UU, pU, EU.start, aU.getTypeChecker())
+           const cC = mbC.ChangeTracker.with(CC, (CC => {
+             wC = HNC(CC, FC, IC.start, zC.getTypeChecker())
```

#### 2817. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103084` → after: `L103084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103084) · [Before (L103084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103084)

```diff
-           return cU ? [bhU(qMU, XU, cU, qMU, eH.Fix_all_implicit_this_errors)] : hU
+           return wC ? [JGC(VNC, cC, wC, VNC, By.Fix_all_implicit_this_errors)] : GC
```

#### 2818. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103086-L103088` → after: `L103086-L103088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103086-L103088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103086-L103088) · [Before (L103086-L103088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103086-L103088)

```diff
-         fixIds: [qMU],
-         getAllCodeActions: UU => PhU(UU, lMU, ((pU, aU) => {
-           RMU(pU, aU.file, aU.start, UU.program.getTypeChecker())
+         fixIds: [VNC],
+         getAllCodeActions: CC => OGC(CC, aNC, ((FC, zC) => {
+           HNC(FC, zC.file, zC.start, CC.program.getTypeChecker())
```

#### 2819. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103091-L103092` → after: `L103091-L103092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103091-L103092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103091-L103092) · [Before (L103091-L103092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103091-L103092)

```diff
-       var FMU = "fixImportNonExportedMember",
-         PMU = [eH.Module_0_declares_1_locally_but_it_is_not_exported.code];
+       var RNC = "fixImportNonExportedMember",
+         ONC = [By.Module_0_declares_1_locally_but_it_is_not_exported.code];
```

#### 2820. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103094` → after: `L103094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103094) · [Before (L103094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103094)

```diff
-       function IMU(UU, pU, aU) {
+       function bNC(CC, FC, zC) {
```

#### 2821. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103110` → after: `L103110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103110) · [Before (L103110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103110)

```diff
-           const vU = NMU(DU);
+           const pC = qNC(vC);
```

#### 2822. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103124` → after: `L103124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103124) · [Before (L103124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103124)

```diff
-       function ZMU(UU, pU, aU) {
+       function xNC(CC, FC, zC) {
```

#### 2823. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103130-L103131` → after: `L103130-L103131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103130-L103131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103130-L103131) · [Before (L103130-L103131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103130-L103131)

```diff
-         const dU = zMU(XU, EU.isTypeOnly);
-         dU ? BMU(UU, pU, XU, dU, [EU]) : UI(cU) ? UU.insertExportModifier(XU, cU) : uMU(UU, pU, XU, [EU])
+         const gC = ENC(cC, IC.isTypeOnly);
+         gC ? QNC(CC, FC, cC, gC, [IC]) : Cb(wC) ? CC.insertExportModifier(cC, wC) : DNC(CC, FC, cC, [IC])
```

#### 2824. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103134-L103135` → after: `L103134-L103135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103134-L103135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103134-L103135) · [Before (L103134-L103135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103134-L103135)

```diff
-       function xMU(UU, pU, aU, EU, cU) {
-         vU(EU) && (cU ? BMU(UU, pU, aU, cU, EU) : uMU(UU, pU, aU, EU))
+       function ZNC(CC, FC, zC, IC, wC) {
+         pC(IC) && (wC ? QNC(CC, FC, zC, wC, IC) : DNC(CC, FC, zC, IC))
```

#### 2825. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103138` → after: `L103138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103138) · [Before (L103138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103138)

```diff
-       function zMU(UU, pU) {
+       function ENC(CC, FC) {
```

#### 2826. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103142` → after: `L103142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103142) · [Before (L103142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103142)

```diff
-       function BMU(UU, pU, aU, EU, cU) {
+       function QNC(CC, FC, zC, IC, wC) {
```

#### 2827. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103145` → after: `L103145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103145) · [Before (L103145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103145)

```diff
-         UU.replaceNode(aU, EU, IZ.updateExportDeclaration(EU, EU.modifiers, EU.isTypeOnly, IZ.createNamedExports(IZ.createNodeArray([...XU, ...YMU(cU, dU)], XU.hasTrailingComma)), EU.moduleSpecifier, EU.attributes))
+         CC.replaceNode(zC, IC, bx.updateExportDeclaration(IC, IC.modifiers, IC.isTypeOnly, bx.createNamedExports(bx.createNodeArray([...cC, ...uNC(wC, gC)], cC.hasTrailingComma)), IC.moduleSpecifier, IC.attributes))
```

#### 2828. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103148-L103149` → after: `L103148-L103149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103148-L103149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103148-L103149) · [Before (L103148-L103149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103148-L103149)

```diff
-       function uMU(UU, pU, aU, EU) {
-         UU.insertNodeAtEndOfScope(aU, aU, IZ.createExportDeclaration(void 0, !1, IZ.createNamedExports(YMU(EU, rR(pU.getCompilerOptions()))), void 0, void 0))
+       function DNC(CC, FC, zC, IC) {
+         CC.insertNodeAtEndOfScope(zC, zC, bx.createExportDeclaration(void 0, !1, bx.createNamedExports(uNC(IC, UH(FC.getCompilerOptions()))), void 0, void 0))
```

#### 2829. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103152` → after: `L103152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103152) · [Before (L103152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103152)

```diff
-       function YMU(UU, pU) {
+       function uNC(CC, FC) {
```

#### 2830. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103156` → after: `L103156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103156) · [Before (L103156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103156)

```diff
-       function NMU(UU) {
+       function qNC(CC) {
```

#### 2831. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103160` → after: `L103160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103160) · [Before (L103160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103160)

```diff
-         return aU && 1 === vU(aU.declarationList.declarations) ? aU : pU
+         return zC && 1 === pC(zC.declarationList.declarations) ? zC : FC
```

#### 2832. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103162-L103164` → after: `L103162-L103164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103162-L103164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103162-L103164) · [Before (L103162-L103164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103162-L103164)

```diff
-       ThU({
-         errorCodes: PMU,
-         fixIds: [FMU],
+       SGC({
+         errorCodes: ONC,
+         fixIds: [RNC],
```

#### 2833. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103170` → after: `L103170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103170) · [Before (L103170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103170)

```diff
-           } = UU, cU = IMU(pU, aU.start, EU);
+           } = CC, wC = bNC(FC, zC.start, IC);
```

#### 2834. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103172-L103173` → after: `L103172-L103173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103172-L103173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103172-L103173) · [Before (L103172-L103173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103172-L103173)

```diff
-           const XU = jIU.ChangeTracker.with(UU, (UU => ZMU(UU, EU, cU)));
-           return [bhU(FMU, XU, [eH.Export_0_from_module_1, cU.exportName.node.text, cU.moduleSpecifier], FMU, eH.Export_all_referenced_locals)]
+           const cC = mbC.ChangeTracker.with(CC, (CC => xNC(CC, IC, wC)));
+           return [JGC(RNC, cC, [By.Export_0_from_module_1, wC.exportName.node.text, wC.moduleSpecifier], RNC, By.Export_all_referenced_locals)]
```

#### 2835. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103179` → after: `L103179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103179) · [Before (L103179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103179)

```diff
-           return RhU(jIU.ChangeTracker.with(UU, (aU => {
+           return HGC(mbC.ChangeTracker.with(CC, (zC => {
```

#### 2836. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103181-L103182` → after: `L103181-L103182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103181-L103182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103181-L103182) · [Before (L103181-L103182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103181-L103182)

```diff
-             IhU(UU, PMU, (UU => {
-               const cU = IMU(UU.file, UU.start, pU);
+             bGC(CC, ONC, (CC => {
+               const wC = bNC(CC.file, CC.start, FC);
```

#### 2837. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103189` → after: `L103189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103189) · [Before (L103189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103189)

```diff
-               if (void 0 === zMU(HU, XU.isTypeOnly) && UI(dU)) aU.insertExportModifier(HU, dU);
+               if (void 0 === ENC(yC, cC.isTypeOnly) && Cb(gC)) zC.insertExportModifier(yC, gC);
```

#### 2838. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103198-L103199` → after: `L103198-L103199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103198-L103199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103198-L103199) · [Before (L103198-L103199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103198-L103199)

```diff
-               const cU = zMU(EU, !0);
-               cU && cU.isTypeOnly ? (xMU(aU, pU, EU, UU.typeOnlyExports, cU), xMU(aU, pU, EU, UU.exports, zMU(EU, !1))) : xMU(aU, pU, EU, [...UU.exports, ...UU.typeOnlyExports], cU)
+               const wC = ENC(IC, !0);
+               wC && wC.isTypeOnly ? (ZNC(zC, FC, IC, CC.typeOnlyExports, wC), ZNC(zC, FC, IC, CC.exports, ENC(IC, !1))) : ZNC(zC, FC, IC, [...CC.exports, ...CC.typeOnlyExports], wC)
```

#### 2839. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103204` → after: `L103204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103204) · [Before (L103204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103204)

```diff
-       var LMU = "fixIncorrectNamedTupleSyntax";
+       var dNC = "fixIncorrectNamedTupleSyntax";
```

#### 2840. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103206` → after: `L103206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103206) · [Before (L103206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103206)

```diff
-       function GMU(UU, pU) {
+       function hNC(CC, FC) {
```

#### 2841. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103210` → after: `L103210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103210) · [Before (L103210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103210)

```diff
-       function SMU(UU, pU, aU) {
+       function TNC(CC, FC, zC) {
```

#### 2842. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103219` → after: `L103219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103219) · [Before (L103219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103219)

```diff
-       ThU({
+       SGC({
```

#### 2843. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103225-L103226` → after: `L103225-L103226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103225-L103226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103225-L103226) · [Before (L103225-L103226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103225-L103226)

```diff
-           } = UU, EU = GMU(pU, aU.start), cU = jIU.ChangeTracker.with(UU, (UU => SMU(UU, pU, EU)));
-           return [bhU(LMU, cU, eH.Move_labeled_tuple_element_modifiers_to_labels, LMU, eH.Move_labeled_tuple_element_modifiers_to_labels)]
+           } = CC, IC = hNC(FC, zC.start), wC = mbC.ChangeTracker.with(CC, (CC => TNC(CC, FC, IC)));
+           return [JGC(dNC, wC, By.Move_labeled_tuple_element_modifiers_to_labels, dNC, By.Move_labeled_tuple_element_modifiers_to_labels)]
```

#### 2844. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103228` → after: `L103228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103228) · [Before (L103228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103228)

```diff
-         fixIds: [LMU]
+         fixIds: [dNC]
```

#### 2845. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103230-L103231` → after: `L103230-L103231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103230-L103231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103230-L103231) · [Before (L103230-L103231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103230-L103231)

```diff
-       var iMU = "fixSpelling",
-         jMU = [eH.Property_0_does_not_exist_on_type_1_Did_you_mean_2.code, eH.Property_0_may_not_exist_on_type_1_Did_you_mean_2.code, eH.Cannot_find_name_0_Did_you_mean_1.code, eH.Could_not_find_name_0_Did_you_mean_1.code, eH.Cannot_find_namespace_0_Did_you_mean_1.code, eH.Cannot … [truncated]
+       var BNC = "fixSpelling",
+         XNC = [By.Property_0_does_not_exist_on_type_1_Did_you_mean_2.code, By.Property_0_may_not_exist_on_type_1_Did_you_mean_2.code, By.Cannot_find_name_0_Did_you_mean_1.code, By.Could_not_find_name_0_Did_you_mean_1.code, By.Cannot_find_namespace_0_Did_you_mean_1.code, By.Cannot … [truncated]
```

#### 2846. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103233` → after: `L103233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103233) · [Before (L103233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103233)

```diff
-       function eMU(UU, pU, aU, EU) {
+       function mNC(CC, FC, zC, IC) {
```

#### 2847. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103251` → after: `L103251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103251) · [Before (L103251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103251)

```diff
-           const pU = JMU(aU, wh(cU, Ju), UU);
+           const FC = eNC(zC, jG(wC, eD), CC);
```

#### 2848. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103266` → after: `L103266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103266) · [Before (L103266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103266)

```diff
-           WE.assert(void 0 !== pU, "name should be defined"), HU = dU.getSuggestedSymbolForNonexistentSymbol(cU, pU, tMU(UU))
+           PI.assert(void 0 !== FC, "name should be defined"), yC = gC.getSuggestedSymbolForNonexistentSymbol(wC, FC, lNC(CC))
```

#### 2849. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103274` → after: `L103274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103274) · [Before (L103274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103274)

```diff
-       function QMU(UU, pU, aU, EU, cU) {
+       function LNC(CC, FC, zC, IC, wC) {
```

#### 2850. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103282` → after: `L103282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103282) · [Before (L103282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103282)

```diff
-       function tMU(UU) {
+       function lNC(CC) {
```

#### 2851. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103287` → after: `L103287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103287) · [Before (L103287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103287)

```diff
-       function JMU(UU, pU, aU) {
+       function eNC(CC, FC, zC) {
```

#### 2852. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103293-L103294` → after: `L103293-L103294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103293-L103294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103293-L103294) · [Before (L103293-L103294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103293-L103294)

```diff
-       ThU({
-         errorCodes: jMU,
+       SGC({
+         errorCodes: XNC,
```

#### 2853. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103299` → after: `L103299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103299) · [Before (L103299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103299)

```diff
-           } = UU, EU = eMU(pU, UU.span.start, UU, aU);
+           } = CC, IC = mNC(FC, CC.span.start, CC, zC);
```

#### 2854. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103305` → after: `L103305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103305) · [Before (L103305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103305)

```diff
-           return [bhU("spelling", jIU.ChangeTracker.with(UU, (UU => QMU(UU, pU, cU, XU, dU))), [eH.Change_spelling_to_0, XD(XU)], iMU, eH.Fix_all_detected_spelling_errors)]
+           return [JGC("spelling", mbC.ChangeTracker.with(CC, (CC => LNC(CC, FC, wC, cC, gC))), [By.Change_spelling_to_0, Fv(cC)], BNC, By.Fix_all_detected_spelling_errors)]
```

#### 2855. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103307-L103309` → after: `L103307-L103309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103307-L103309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103307-L103309) · [Before (L103307-L103309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103307-L103309)

```diff
-         fixIds: [iMU],
-         getAllCodeActions: UU => PhU(UU, jMU, ((pU, aU) => {
-           const EU = eMU(aU.file, aU.start, UU, aU.code),
+         fixIds: [BNC],
+         getAllCodeActions: CC => OGC(CC, XNC, ((FC, zC) => {
+           const IC = mNC(zC.file, zC.start, CC, zC.code),
```

#### 2856. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103311` → after: `L103311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103311) · [Before (L103311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103311)

```diff
-           EU && QMU(pU, UU.sourceFile, EU.node, EU.suggestedSymbol, cU)
+           IC && LNC(FC, CC.sourceFile, IC.node, IC.suggestedSymbol, wC)
```

#### 2857. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103314-L103318` → after: `L103314-L103318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103314-L103318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103314-L103318) · [Before (L103314-L103318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103314-L103318)

```diff
-       var yMU = "returnValueCorrect",
-         kMU = "fixAddReturnStatement",
-         oMU = "fixRemoveBracesFromArrowFunctionBody",
-         gMU = "fixWrapTheBlockWithParen",
-         mMU = [eH.A_function_whose_declared_type_is_neither_undefined_void_nor_any_must_return_a_value.code, eH.Type_0_is_not_assignable_to_type_1.code, eH.Argument_of_type_0_is_not_assignable_to_parameter_of_type_1.code];
+       var sNC = "returnValueCorrect",
+         jNC = "fixAddReturnStatement",
+         KNC = "fixRemoveBracesFromArrowFunctionBody",
+         YNC = "fixWrapTheBlockWithParen",
+         rNC = [By.A_function_whose_declared_type_is_neither_undefined_void_nor_any_must_return_a_value.code, By.Type_0_is_not_assignable_to_type_1.code, By.Argument_of_type_0_is_not_assignable_to_parameter_of_type_1.code];
```

#### 2858. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103320` → after: `L103320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103320) · [Before (L103320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103320)

```diff
-       function wMU(UU, pU, aU) {
+       function ANC(CC, FC, zC) {
```

#### 2859. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103327` → after: `L103327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103327) · [Before (L103327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103327)

```diff
-       function OMU(UU, pU, aU, EU) {
+       function oNC(CC, FC, zC, IC) {
```

#### 2860. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103330` → after: `L103330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103330) · [Before (L103330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103330)

```diff
-         if (Vu(cU) && UKU(UU, pU, UU.getTypeAtLocation(cU.expression), aU, EU)) return {
+         if (tD(wC) && CiC(CC, FC, CC.getTypeAtLocation(wC.expression), zC, IC)) return {
```

#### 2861. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103339` → after: `L103339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103339) · [Before (L103339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103339)

```diff
-           if (UKU(UU, pU, wMU(UU, cU.label, cU.statement.expression), aU, EU)) return eB(pU) ? {
+           if (CiC(CC, FC, ANC(CC, wC.label, wC.statement.expression), zC, IC)) return mQ(FC) ? {
```

#### 2862. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103356` → after: `L103356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103356) · [Before (L103356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103356)

```diff
-             if (UKU(UU, pU, wMU(UU, XU.label, XU.statement.expression), aU, EU)) return {
+             if (CiC(CC, FC, ANC(CC, cC.label, cC.statement.expression), zC, IC)) return {
```

#### 2863. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103367` → after: `L103367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103367) · [Before (L103367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103367)

```diff
-       function UKU(UU, pU, aU, EU, cU) {
+       function CiC(CC, FC, zC, IC, wC) {
```

#### 2864. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103379` → after: `L103379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103379) · [Before (L103379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103379)

```diff
-       function pKU(UU, pU, aU, EU) {
+       function FiC(CC, FC, zC, IC) {
```

#### 2865. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103386` → after: `L103386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103386) · [Before (L103386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103386)

```diff
-             return OMU(UU, XU, UU.getTypeFromTypeNode(XU.type), !1);
+             return oNC(CC, cC, CC.getTypeFromTypeNode(cC.type), !1);
```

#### 2866. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103393` → after: `L103393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103393) · [Before (L103393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103393)

```diff
-             return OMU(UU, XU, aU, !0);
+             return oNC(CC, cC, zC, !0);
```

#### 2867. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103396` → after: `L103396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103396) · [Before (L103396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103396)

```diff
-             const EU = aKU(cU.parent);
+             const IC = ziC(wC.parent);
```

#### 2868. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103398` → after: `L103398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103398) · [Before (L103398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103398)

```diff
-             return OMU(UU, EU, UU.getTypeAtLocation(cU.parent), !0)
+             return oNC(CC, IC, CC.getTypeAtLocation(wC.parent), !0)
```

#### 2869. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103402` → after: `L103402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103402) · [Before (L103402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103402)

```diff
-       function aKU(UU) {
+       function ziC(CC) {
```

#### 2870. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103421` → after: `L103421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103421) · [Before (L103421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103421)

```diff
-       function EKU(UU, pU, aU, EU) {
+       function IiC(CC, FC, zC, IC) {
```

#### 2871. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103425-L103426` → after: `L103425-L103426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103425-L103426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103425-L103426) · [Before (L103425-L103426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103425-L103426)

```diff
-           leadingTriviaOption: jIU.LeadingTriviaOption.Exclude,
-           trailingTriviaOption: jIU.TrailingTriviaOption.Exclude,
+           leadingTriviaOption: mbC.LeadingTriviaOption.Exclude,
+           trailingTriviaOption: mbC.TrailingTriviaOption.Exclude,
```

#### 2872. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103431` → after: `L103431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103431) · [Before (L103431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103431)

```diff
-       function cKU(UU, pU, aU, EU, cU, XU) {
+       function wiC(CC, FC, zC, IC, wC, cC) {
```

#### 2873. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103436` → after: `L103436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103436) · [Before (L103436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103436)

```diff
-       function XKU(UU, pU, aU, EU) {
+       function ciC(CC, FC, zC, IC) {
```

#### 2874. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103440-L103442` → after: `L103440-L103442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103440-L103442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103440-L103442) · [Before (L103440-L103442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103440-L103442)

```diff
-       function dKU(UU, pU, aU) {
-         const EU = jIU.ChangeTracker.with(UU, (EU => EKU(EU, UU.sourceFile, pU, aU)));
-         return bhU(yMU, EU, eH.Add_a_return_statement, kMU, eH.Add_all_missing_return_statement)
+       function giC(CC, FC, zC) {
+         const IC = mbC.ChangeTracker.with(CC, (IC => IiC(IC, CC.sourceFile, FC, zC)));
+         return JGC(sNC, IC, By.Add_a_return_statement, jNC, By.Add_all_missing_return_statement)
```

#### 2875. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103445-L103447` → after: `L103445-L103447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103445-L103447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103445-L103447) · [Before (L103445-L103447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103445-L103447)

```diff
-       function HKU(UU, pU, aU, EU) {
-         const cU = jIU.ChangeTracker.with(UU, (cU => cKU(cU, UU.sourceFile, pU, aU, EU, !1)));
-         return bhU(yMU, cU, eH.Remove_braces_from_arrow_function_body, oMU, eH.Remove_braces_from_all_arrow_function_bodies_with_relevant_issues)
+       function yiC(CC, FC, zC, IC) {
+         const wC = mbC.ChangeTracker.with(CC, (wC => wiC(wC, CC.sourceFile, FC, zC, IC, !1)));
+         return JGC(sNC, wC, By.Remove_braces_from_arrow_function_body, KNC, By.Remove_braces_from_all_arrow_function_bodies_with_relevant_issues)
```

#### 2876. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103450-L103452` → after: `L103450-L103452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103450-L103452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103450-L103452) · [Before (L103450-L103452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103450-L103452)

```diff
-       function sKU(UU, pU, aU) {
-         const EU = jIU.ChangeTracker.with(UU, (EU => XKU(EU, UU.sourceFile, pU, aU)));
-         return bhU(yMU, EU, eH.Wrap_the_following_body_with_parentheses_which_should_be_an_object_literal, gMU, eH.Wrap_all_object_literal_with_parentheses)
+       function kiC(CC, FC, zC) {
+         const IC = mbC.ChangeTracker.with(CC, (IC => ciC(IC, CC.sourceFile, FC, zC)));
+         return JGC(sNC, IC, By.Wrap_the_following_body_with_parentheses_which_should_be_an_object_literal, YNC, By.Wrap_all_object_literal_with_parentheses)
```

#### 2877. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103454-L103456` → after: `L103454-L103456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103454-L103456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103454-L103456) · [Before (L103454-L103456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103454-L103456)

```diff
-       ThU({
-         errorCodes: mMU,
-         fixIds: [kMU, oMU, gMU],
+       SGC({
+         errorCodes: rNC,
+         fixIds: [jNC, KNC, YNC],
```

#### 2878. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103465-L103466` → after: `L103465-L103466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103465-L103466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103465-L103466) · [Before (L103465-L103466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103465-L103466)

```diff
-           } = UU, XU = pKU(pU.getTypeChecker(), aU, EU, cU);
-           if (XU) return 0 === XU.kind ? hp([dKU(UU, XU.expression, XU.statement)], eB(XU.declaration) ? HKU(UU, XU.declaration, XU.expression, XU.commentSource) : void 0) : [sKU(UU, XU.declaration, XU.expression)]
+           } = CC, cC = FiC(FC.getTypeChecker(), zC, IC, wC);
+           if (cC) return 0 === cC.kind ? GF([giC(CC, cC.expression, cC.statement)], mQ(cC.declaration) ? yiC(CC, cC.declaration, cC.expression, cC.commentSource) : void 0) : [kiC(CC, cC.declaration, cC.expression)]
```

#### 2879. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103468-L103469` → after: `L103468-L103469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103468-L103469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103468-L103469) · [Before (L103468-L103469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103468-L103469)

```diff
-         getAllCodeActions: UU => PhU(UU, mMU, ((pU, aU) => {
-           const EU = pKU(UU.program.getTypeChecker(), aU.file, aU.start, aU.code);
+         getAllCodeActions: CC => OGC(CC, rNC, ((FC, zC) => {
+           const IC = FiC(CC.program.getTypeChecker(), zC.file, zC.start, zC.code);
```

#### 2880. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103471-L103472` → after: `L103471-L103472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103471-L103472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103471-L103472) · [Before (L103471-L103472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103471-L103472)

```diff
-             case kMU:
-               EKU(pU, aU.file, EU.expression, EU.statement);
+             case jNC:
+               IiC(FC, zC.file, IC.expression, IC.statement);
```

#### 2881. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103474` → after: `L103474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103474) · [Before (L103474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103474)

```diff
-             case oMU:
+             case KNC:
```

#### 2882. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103476` → after: `L103476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103476) · [Before (L103476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103476)

```diff
-               cKU(pU, aU.file, EU.declaration, EU.expression, EU.commentSource, !1);
+               wiC(FC, zC.file, IC.declaration, IC.expression, IC.commentSource, !1);
```

#### 2883. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103478` → after: `L103478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103478) · [Before (L103478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103478)

```diff
-             case gMU:
+             case YNC:
```

#### 2884. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103480` → after: `L103480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103480) · [Before (L103480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103480)

```diff
-               XKU(pU, aU.file, EU.declaration, EU.expression);
+               ciC(FC, zC.file, IC.declaration, IC.expression);
```

#### 2885. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103487-L103491` → after: `L103487-L103491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103487-L103491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103487-L103491) · [Before (L103487-L103491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103487-L103491)

```diff
-       var hKU = "fixMissingMember",
-         DKU = "fixMissingProperties",
-         vKU = "fixMissingAttributes",
-         AKU = "fixMissingFunctionDeclaration",
-         nKU = [eH.Property_0_does_not_exist_on_type_1.code, eH.Property_0_does_not_exist_on_type_1_Did_you_mean_2.code, eH.Property_0_is_missing_in_type_1_but_required_in_type_2.code, eH.Type_0_is_missing_the_following_properties_from_type_1_Colon_2.code, eH.Type_0_is_missing_the … [truncated]
+       var GiC = "fixMissingMember",
+         viC = "fixMissingProperties",
+         piC = "fixMissingAttributes",
+         niC = "fixMissingFunctionDeclaration",
+         MiC = [By.Property_0_does_not_exist_on_type_1.code, By.Property_0_does_not_exist_on_type_1_Did_you_mean_2.code, By.Property_0_is_missing_in_type_1_but_required_in_type_2.code, By.Type_0_is_missing_the_following_properties_from_type_1_Colon_2.code, By.Type_0_is_missing_the … [truncated]
```

#### 2886. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103493` → after: `L103493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103493) · [Before (L103493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103493)

```diff
-       function MKU(UU, pU, aU, EU, cU) {
+       function NiC(CC, FC, zC, IC, wC) {
```

#### 2887. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103545` → after: `L103545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103545) · [Before (L103545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103545)

```diff
-           const UU = uKU(EU, KR(cU.getCompilerOptions()), HU.parent);
+           const CC = DiC(IC, iH(wC.getCompilerOptions()), yC.parent);
```

#### 2888. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103564` → after: `L103564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103564) · [Before (L103564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103564)

```diff
-               parentDeclaration: LKU(HU)
+               parentDeclaration: diC(yC)
```

#### 2889. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103573` → after: `L103573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103573) · [Before (L103573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103573)

```diff
-             parentDeclaration: LKU(HU)
+             parentDeclaration: diC(yC)
```

#### 2890. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103629-L103630` → after: `L103629-L103630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103629-L103630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103629-L103630) · [Before (L103629-L103630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103629-L103630)

```diff
-       function KKU(UU, pU) {
-         return pU.isJSFile ? KE(VKU(UU, pU)) : rKU(UU, pU)
+       function iiC(CC, FC) {
+         return FC.isJSFile ? NI(tiC(CC, FC)) : UiC(CC, FC)
```

#### 2891. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103633` → after: `L103633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103633) · [Before (L103633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103633)

```diff
-       function VKU(UU, pU) {
+       function tiC(CC, FC) {
```

#### 2892. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103641` → after: `L103641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103641) · [Before (L103641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103641)

```diff
-         const dU = jIU.ChangeTracker.with(UU, (UU => bKU(UU, EU, aU, XU, !!(256 & cU))));
+         const gC = mbC.ChangeTracker.with(CC, (CC => JiC(CC, IC, zC, cC, !!(256 & wC))));
```

#### 2893. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103644` → after: `L103644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103644) · [Before (L103644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103644)

```diff
-         return bhU(hKU, dU, [HU, XU.text], hKU, eH.Add_all_missing_members)
+         return JGC(GiC, gC, [yC, cC.text], GiC, By.Add_all_missing_members)
```

#### 2894. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103647` → after: `L103647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103647) · [Before (L103647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103647)

```diff
-       function bKU(UU, pU, aU, EU, cU) {
+       function JiC(CC, FC, zC, IC, wC) {
```

#### 2895. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103652` → after: `L103652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103652) · [Before (L103652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103652)

```diff
-             cU = CKU(IZ.createIdentifier(EU), XU);
+             wC = fiC(bx.createIdentifier(IC), cC);
```

#### 2896. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103656` → after: `L103656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103656) · [Before (L103656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103656)

```diff
-             cU = WKU(aU);
+             wC = WiC(zC);
```

#### 2897. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103661` → after: `L103661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103661) · [Before (L103661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103661)

```diff
-           const cU = CKU(IZ.createThis(), XU);
+           const wC = fiC(bx.createThis(), cC);
```

#### 2898. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103666-L103667` → after: `L103666-L103667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103666-L103667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103666-L103667) · [Before (L103666-L103667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103666-L103667)

```diff
-       function CKU(UU, pU) {
-         return IZ.createExpressionStatement(IZ.createAssignment(IZ.createPropertyAccessExpression(UU, pU), zKU()))
+       function fiC(CC, FC) {
+         return bx.createExpressionStatement(bx.createAssignment(bx.createPropertyAccessExpression(CC, FC), EiC()))
```

#### 2899. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103670` → after: `L103670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103670) · [Before (L103670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103670)

```diff
-       function rKU(UU, pU) {
+       function UiC(CC, FC) {
```

#### 2900. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103679-L103682` → after: `L103679-L103682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103679-L103682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103679-L103682) · [Before (L103679-L103682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103679-L103682)

```diff
-           sU = TKU(UU.program.getTypeChecker(), aU, XU),
-           hU = pU => jIU.ChangeTracker.with(UU, (UU => fKU(UU, EU, aU, dU, sU, pU))),
-           DU = [bhU(hKU, hU(256 & cU), [HU ? eH.Declare_static_property_0 : eH.Declare_property_0, dU], hKU, eH.Add_all_missing_members)];
-         return HU || Fz(XU) || (2 & cU && DU.unshift(VhU(hKU, hU(2), [eH.Declare_private_property_0, dU])), DU.push(qKU(UU, EU, aU, XU.text, sU))), DU
+           kC = SiC(CC.program.getTypeChecker(), zC, cC),
+           GC = FC => mbC.ChangeTracker.with(CC, (CC => PiC(CC, IC, zC, gC, kC, FC))),
+           vC = [JGC(GiC, GC(256 & wC), [yC ? By.Declare_static_property_0 : By.Declare_property_0, gC], GiC, By.Add_all_missing_members)];
+         return yC || RE(cC) || (2 & wC && vC.unshift(tGC(GiC, GC(2), [By.Declare_private_property_0, gC])), vC.push(ViC(CC, IC, zC, cC.text, kC))), vC
```

#### 2901. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103685` → after: `L103685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103685) · [Before (L103685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103685)

```diff
-       function TKU(UU, pU, aU) {
+       function SiC(CC, FC, zC) {
```

#### 2902. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103699` → after: `L103699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103699) · [Before (L103699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103699)

```diff
-       function fKU(UU, pU, aU, EU, cU, XU) {
+       function PiC(CC, FC, zC, IC, wC, cC) {
```

#### 2903. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103702` → after: `L103702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103702) · [Before (L103702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103702)

```diff
-           sU = WKU(aU);
+           kC = WiC(zC);
```

#### 2904. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103706` → after: `L103706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103706) · [Before (L103706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103706)

```diff
-       function WKU(UU) {
+       function WiC(CC) {
```

#### 2905. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103715` → after: `L103715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103715) · [Before (L103715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103715)

```diff
-       function qKU(UU, pU, aU, EU, cU) {
+       function ViC(CC, FC, zC, IC, wC) {
```

#### 2906. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103719-L103720` → after: `L103719-L103720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103719-L103720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103719-L103720) · [Before (L103719-L103720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103719-L103720)

```diff
-           sU = jIU.ChangeTracker.with(UU, (UU => UU.insertMemberAtStart(pU, aU, HU)));
-         return VhU(hKU, sU, [eH.Add_index_signature_for_property_0, EU])
+           kC = mbC.ChangeTracker.with(CC, (CC => CC.insertMemberAtStart(FC, zC, yC)));
+         return tGC(GiC, kC, [By.Add_index_signature_for_property_0, IC])
```

#### 2907. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103723` → after: `L103723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103723) · [Before (L103723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103723)

```diff
-       function lKU(UU, pU) {
+       function aiC(CC, FC) {
```

#### 2908. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103733-L103735` → after: `L103733-L103735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103733-L103735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103733-L103735) · [Before (L103733-L103735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103733-L103735)

```diff
-           sU = pU => jIU.ChangeTracker.with(UU, (cU => RKU(UU, cU, dU, XU, pU, aU, EU))),
-           hU = [bhU(hKU, sU(256 & cU), [256 & cU ? eH.Declare_static_method_0 : eH.Declare_method_0, HU], hKU, eH.Add_all_missing_members)];
-         return 2 & cU && hU.unshift(VhU(hKU, sU(2), [eH.Declare_private_method_0, HU])), hU
+           kC = FC => mbC.ChangeTracker.with(CC, (wC => HiC(CC, wC, gC, cC, FC, zC, IC))),
+           GC = [JGC(GiC, kC(256 & wC), [256 & wC ? By.Declare_static_method_0 : By.Declare_method_0, yC], GiC, By.Add_all_missing_members)];
+         return 2 & wC && GC.unshift(tGC(GiC, kC(2), [By.Declare_private_method_0, yC])), GC
```

#### 2909. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103738-L103741` → after: `L103738-L103741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103738-L103741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103738-L103741) · [Before (L103738-L103741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103738-L103741)

```diff
-       function RKU(UU, pU, aU, EU, cU, XU, dU) {
-         const HU = pnU(dU, UU.program, UU.preferences, UU.host),
-           sU = oCU(EA(XU) ? 175 : 174, UU, HU, aU, EU, cU, XU),
-           hU = YKU(XU, aU);
+       function HiC(CC, FC, zC, IC, wC, cC, gC) {
+         const yC = FMC(gC, CC.program, CC.preferences, CC.host),
+           kC = KfC(Cn(cC) ? 175 : 174, CC, yC, zC, IC, wC, cC),
+           GC = uiC(cC, zC);
```

#### 2910. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103745` → after: `L103745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103745) · [Before (L103745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103745)

```diff
-       function FKU(UU, pU, aU) {
+       function RiC(CC, FC, zC) {
```

#### 2911. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103760` → after: `L103760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103760) · [Before (L103760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103760)

```diff
-       function PKU(UU, pU, aU) {
+       function OiC(CC, FC, zC) {
```

#### 2912. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103762-L103763` → after: `L103762-L103763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103762-L103763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103762-L103763) · [Before (L103762-L103763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103762-L103763)

```diff
-           cU = pnU(pU.sourceFile, pU.program, pU.preferences, pU.host),
-           XU = 2 === aU.kind ? oCU(263, pU, cU, aU.call, ED(aU.token), aU.modifierFlags, aU.parentDeclaration) : kCU(263, pU, EU, aU.signature, vrU(eH.Function_not_implemented.message, EU), aU.token, void 0, void 0, void 0, cU);
+           wC = FMC(FC.sourceFile, FC.program, FC.preferences, FC.host),
+           cC = 2 === zC.kind ? KfC(263, FC, wC, zC.call, oG(zC.token), zC.modifierFlags, zC.parentDeclaration) : jfC(263, FC, IC, zC.signature, pUC(By.Function_not_implemented.message, IC), zC.token, void 0, void 0, void 0, wC);
```

#### 2913. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103767-L103768` → after: `L103767-L103768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103767-L103768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103767-L103768) · [Before (L103767-L103768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103767-L103768)

```diff
-       function IKU(UU, pU, aU) {
-         const EU = pnU(pU.sourceFile, pU.program, pU.preferences, pU.host),
+       function biC(CC, FC, zC) {
+         const IC = FMC(FC.sourceFile, FC.program, FC.preferences, FC.host),
```

#### 2914. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103774` → after: `L103774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103774) · [Before (L103774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103774)

```diff
-             const dU = xKU(pU, XU, EU, cU, XU.getTypeOfSymbol(UU), aU.parentDeclaration),
+             const gC = ZiC(FC, cC, IC, wC, cC.getTypeOfSymbol(CC), zC.parentDeclaration),
```

#### 2915. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103786-L103787` → after: `L103786-L103787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103786-L103787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103786-L103787) · [Before (L103786-L103787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103786-L103787)

```diff
-       function ZKU(UU, pU, aU) {
-         const EU = pnU(pU.sourceFile, pU.program, pU.preferences, pU.host),
+       function xiC(CC, FC, zC) {
+         const IC = FMC(FC.sourceFile, FC.program, FC.preferences, FC.host),
```

#### 2916. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103792-L103793` → after: `L103792-L103793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103792-L103793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103792-L103793) · [Before (L103792-L103793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103792-L103793)

```diff
-             const HU = xKU(pU, dU, EU, cU, dU.getTypeOfSymbol(UU), aU.parentDeclaration);
-             return IZ.createPropertyAssignment(NKU(UU, XU, cU, dU), HU)
+             const yC = ZiC(FC, gC, IC, wC, gC.getTypeOfSymbol(CC), zC.parentDeclaration);
+             return bx.createPropertyAssignment(qiC(CC, cC, wC, gC), yC)
```

#### 2917. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103796-L103797` → after: `L103796-L103797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103796-L103797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103796-L103797) · [Before (L103796-L103797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103796-L103797)

```diff
-             leadingTriviaOption: jIU.LeadingTriviaOption.Exclude,
-             trailingTriviaOption: jIU.TrailingTriviaOption.Exclude,
+             leadingTriviaOption: mbC.LeadingTriviaOption.Exclude,
+             trailingTriviaOption: mbC.TrailingTriviaOption.Exclude,
```

#### 2918. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103803-L103804` → after: `L103803-L103804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103803-L103804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103803-L103804) · [Before (L103803-L103804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103803-L103804)

```diff
-       function xKU(UU, pU, aU, EU, cU, XU) {
-         if (3 & cU.flags) return zKU();
+       function ZiC(CC, FC, zC, IC, wC, cC) {
+         if (3 & wC.flags) return EiC();
```

#### 2919. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103821` → after: `L103821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103821) · [Before (L103821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103821)

```diff
-           return MU(cU.types, (cU => xKU(UU, pU, aU, EU, cU, XU))) ?? zKU()
+           return NC(wC.types, (wC => ZiC(CC, FC, zC, IC, wC, cC))) ?? EiC()
```

#### 2920. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103824` → after: `L103824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103824) · [Before (L103824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103824)

```diff
-         if (BKU(cU)) {
+         if (QiC(wC)) {
```

#### 2921. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103826` → after: `L103826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103826) · [Before (L103826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103826)

```diff
-             const dU = xKU(UU, pU, aU, EU, pU.getTypeOfSymbol(cU), XU);
+             const gC = ZiC(CC, FC, zC, IC, FC.getTypeOfSymbol(wC), cC);
```

#### 2922. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103832` → after: `L103832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103832) · [Before (L103832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103832)

```diff
-           if (void 0 === TU(cU.symbol.declarations || hU, AE(dB, oz, gz))) return zKU();
+           if (void 0 === SC(wC.symbol.declarations || GC, pI(gQ, KE, YE))) return EiC();
```

#### 2923. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103834-L103835` → after: `L103834-L103835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103834-L103835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103834-L103835) · [Before (L103834-L103835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103834-L103835)

```diff
-           if (void 0 === dU) return zKU();
-           return kCU(219, UU, EU, dU[0], vrU(eH.Function_not_implemented.message, EU), void 0, void 0, void 0, XU, aU) ?? zKU()
+           if (void 0 === gC) return EiC();
+           return jfC(219, CC, IC, gC[0], pUC(By.Function_not_implemented.message, IC), void 0, void 0, void 0, cC, zC) ?? EiC()
```

#### 2924. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103839` → after: `L103839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103839) · [Before (L103839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103839)

```diff
-           if (void 0 === UU || AW(UU)) return zKU();
+           if (void 0 === CC || nW(CC)) return EiC();
```

#### 2925. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103841` → after: `L103841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103841) · [Before (L103841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103841)

```diff
-           return pU && vU(pU.parameters) ? zKU() : IZ.createNewExpression(IZ.createIdentifier(cU.symbol.name), void 0, void 0)
+           return FC && pC(FC.parameters) ? EiC() : bx.createNewExpression(bx.createIdentifier(wC.symbol.name), void 0, void 0)
```

#### 2926. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103843` → after: `L103843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103843) · [Before (L103843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103843)

```diff
-         return zKU()
+         return EiC()
```

#### 2927. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103846` → after: `L103846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103846) · [Before (L103846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103846)

```diff
-       function zKU() {
+       function EiC() {
```

#### 2928. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103850` → after: `L103850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103850) · [Before (L103850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103850)

```diff
-       function BKU(UU) {
+       function QiC(CC) {
```

#### 2929. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103854` → after: `L103854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103854) · [Before (L103854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103854)

```diff
-       function uKU(UU, pU, aU) {
+       function DiC(CC, FC, zC) {
```

#### 2930. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103867` → after: `L103867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103867) · [Before (L103867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103867)

```diff
-       function YKU(UU, pU) {
+       function uiC(CC, FC) {
```

#### 2931. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103870` → after: `L103870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103870) · [Before (L103870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103870)

```diff
-         return aU && aU.parent === UU ? aU : void 0
+         return zC && zC.parent === CC ? zC : void 0
```

#### 2932. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103873` → after: `L103873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103873) · [Before (L103873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103873)

```diff
-       function NKU(UU, pU, aU, EU) {
+       function qiC(CC, FC, zC, IC) {
```

#### 2933. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103881` → after: `L103881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103881) · [Before (L103881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103881)

```diff
-       function LKU(UU) {
+       function diC(CC) {
```

#### 2934. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103889` → after: `L103889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103889) · [Before (L103889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103889)

```diff
-       function GKU(UU, pU) {
+       function hiC(CC, FC) {
```

#### 2935. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103902-L103903` → after: `L103902-L103903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103902-L103903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103902-L103903) · [Before (L103902-L103903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103902-L103903)

```diff
-       ThU({
-         errorCodes: nKU,
+       SGC({
+         errorCodes: MiC,
```

#### 2936. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103906` → after: `L103906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103906) · [Before (L103906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103906)

```diff
-             aU = MKU(UU.sourceFile, UU.span.start, UU.errorCode, pU, UU.program);
+             zC = NiC(CC.sourceFile, CC.span.start, CC.errorCode, FC, CC.program);
```

#### 2937. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103909-L103910` → after: `L103909-L103910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103909-L103910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103909-L103910) · [Before (L103909-L103910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103909-L103910)

```diff
-               const pU = jIU.ChangeTracker.with(UU, (pU => ZKU(pU, UU, aU)));
-               return [bhU(DKU, pU, eH.Add_missing_properties, DKU, eH.Add_all_missing_properties)]
+               const FC = mbC.ChangeTracker.with(CC, (FC => xiC(FC, CC, zC)));
+               return [JGC(viC, FC, By.Add_missing_properties, viC, By.Add_all_missing_properties)]
```

#### 2938. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103913-L103914` → after: `L103913-L103914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103913-L103914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103913-L103914) · [Before (L103913-L103914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103913-L103914)

```diff
-               const pU = jIU.ChangeTracker.with(UU, (pU => IKU(pU, UU, aU)));
-               return [bhU(vKU, pU, eH.Add_missing_attributes, vKU, eH.Add_all_missing_attributes)]
+               const FC = mbC.ChangeTracker.with(CC, (FC => biC(FC, CC, zC)));
+               return [JGC(piC, FC, By.Add_missing_attributes, piC, By.Add_all_missing_attributes)]
```

#### 2939. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103917-L103918` → after: `L103917-L103918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103917-L103918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103917-L103918) · [Before (L103917-L103918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103917-L103918)

```diff
-               const pU = jIU.ChangeTracker.with(UU, (pU => PKU(pU, UU, aU)));
-               return [bhU(AKU, pU, [eH.Add_missing_function_declaration_0, aU.token.text], AKU, eH.Add_all_missing_function_declarations)]
+               const FC = mbC.ChangeTracker.with(CC, (FC => OiC(FC, CC, zC)));
+               return [JGC(niC, FC, [By.Add_missing_function_declaration_0, zC.token.text], niC, By.Add_all_missing_function_declarations)]
```

#### 2940. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103921-L103922` → after: `L103921-L103922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103921-L103922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103921-L103922) · [Before (L103921-L103922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103921-L103922)

```diff
-               const pU = jIU.ChangeTracker.with(UU, (pU => FKU(pU, UU.program.getTypeChecker(), aU)));
-               return [bhU(hKU, pU, [eH.Add_missing_enum_member_0, aU.token.text], hKU, eH.Add_all_missing_members)]
+               const FC = mbC.ChangeTracker.with(CC, (FC => RiC(FC, CC.program.getTypeChecker(), zC)));
+               return [JGC(GiC, FC, [By.Add_missing_enum_member_0, zC.token.text], GiC, By.Add_all_missing_members)]
```

#### 2941. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103924` → after: `L103924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103924) · [Before (L103924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103924)

```diff
-             return gU(lKU(UU, aU), KKU(UU, aU))
+             return YC(aiC(CC, zC), iiC(CC, zC))
```

#### 2942. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103927` → after: `L103927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103927) · [Before (L103927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103927)

```diff
-         fixIds: [hKU, AKU, DKU, vKU],
+         fixIds: [GiC, niC, viC, piC],
```

#### 2943. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103933-L103935` → after: `L103933-L103935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103933-L103935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103933-L103935) · [Before (L103933-L103935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103933-L103935)

```diff
-           return RhU(jIU.ChangeTracker.with(UU, (pU => {
-             IhU(UU, nKU, (dU => {
-               const HU = MKU(dU.file, dU.start, dU.code, EU, UU.program);
+           return HGC(mbC.ChangeTracker.with(CC, (FC => {
+             bGC(CC, MiC, (gC => {
+               const yC = NiC(gC.file, gC.start, gC.code, IC, CC.program);
```

#### 2944. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103939-L103942` → after: `L103939-L103942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103939-L103942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103939-L103942) · [Before (L103939-L103942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103939-L103942)

```diff
-                 if (aU !== AKU || 2 !== HU.kind && 5 !== HU.kind) {
-                   if (aU === DKU && 3 === HU.kind) ZKU(pU, UU, HU);
-                   else if (aU === vKU && 4 === HU.kind) IKU(pU, UU, HU);
-                   else if (1 === HU.kind && FKU(pU, EU, HU), 0 === HU.kind) {
+                 if (zC !== niC || 2 !== yC.kind && 5 !== yC.kind) {
+                   if (zC === viC && 3 === yC.kind) xiC(FC, CC, yC);
+                   else if (zC === piC && 4 === yC.kind) biC(FC, CC, yC);
+                   else if (1 === yC.kind && RiC(FC, IC, yC), 0 === yC.kind) {
```

#### 2945. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103949` → after: `L103949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103949) · [Before (L103949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103949)

```diff
-                 } else PKU(pU, UU, HU)
+                 } else OiC(FC, CC, yC)
```

#### 2946. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103951` → after: `L103951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103951) · [Before (L103951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103951)

```diff
-               const dU = hB(cU) ? void 0 : GKU(cU, EU);
+               const gC = GQ(wC) ? void 0 : hiC(wC, IC);
```

#### 2947. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103970` → after: `L103970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103970) · [Before (L103970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103970)

```diff
-                 if (DU && !Fz(hU)) RKU(UU, pU, DU, hU, 256 & sU, aU, cU);
+                 if (vC && !RE(GC)) HiC(CC, FC, vC, GC, 256 & kC, zC, wC);
```

#### 2948. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103972-L103974` → after: `L103972-L103974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103972-L103974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103972-L103974) · [Before (L103972-L103974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103972-L103974)

```diff
-                   const UU = TKU(EU, aU, hU);
-                   fKU(pU, cU, aU, hU.text, UU, 256 & sU)
-                 } else bKU(pU, cU, aU, hU, !!(256 & sU))
+                   const CC = SiC(IC, zC, GC);
+                   PiC(FC, wC, zC, GC.text, CC, 256 & kC)
+                 } else JiC(FC, wC, zC, GC, !!(256 & kC))
```

#### 2949. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103980-L103981` → after: `L103980-L103981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103980-L103981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103980-L103981) · [Before (L103980-L103981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103980-L103981)

```diff
-       var SKU = "addMissingNewOperator",
-         iKU = [eH.Value_of_type_0_is_not_callable_Did_you_mean_to_include_new.code];
+       var TiC = "addMissingNewOperator",
+         BiC = [By.Value_of_type_0_is_not_callable_Did_you_mean_to_include_new.code];
```

#### 2950. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103983-L103984` → after: `L103983-L103984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103983-L103984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103983-L103984) · [Before (L103983-L103984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103983-L103984)

```diff
-       function jKU(UU, pU, aU) {
-         const EU = va(eKU(pU, aU), NB),
+       function XiC(CC, FC, zC) {
+         const IC = vz(miC(FC, zC), qQ),
```

#### 2951. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103989` → after: `L103989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103989) · [Before (L103989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103989)

```diff
-       function eKU(UU, pU) {
+       function miC(CC, FC) {
```

#### 2952. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L103995-L103996` → after: `L103995-L103996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R103995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L103995-L103996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L103995-L103996) · [Before (L103995-L103996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L103995-L103996)

```diff
-       ThU({
-         errorCodes: iKU,
+       SGC({
+         errorCodes: BiC,
```

#### 2953. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104001-L104002` → after: `L104001-L104002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104001-L104002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104001-L104002) · [Before (L104001-L104002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104001-L104002)

```diff
-           } = UU, EU = jIU.ChangeTracker.with(UU, (UU => jKU(UU, pU, aU)));
-           return [bhU(SKU, EU, eH.Add_missing_new_operator_to_call, SKU, eH.Add_missing_new_operator_to_all_calls)]
+           } = CC, IC = mbC.ChangeTracker.with(CC, (CC => XiC(CC, FC, zC)));
+           return [JGC(TiC, IC, By.Add_missing_new_operator_to_call, TiC, By.Add_missing_new_operator_to_all_calls)]
```

#### 2954. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104004-L104005` → after: `L104004-L104005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104004-L104005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104004-L104005) · [Before (L104004-L104005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104004-L104005)

```diff
-         fixIds: [SKU],
-         getAllCodeActions: UU => PhU(UU, iKU, ((pU, aU) => jKU(pU, UU.sourceFile, aU)))
+         fixIds: [TiC],
+         getAllCodeActions: CC => OGC(CC, BiC, ((FC, zC) => XiC(FC, CC.sourceFile, zC)))
```

#### 2955. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104007-L104009` → after: `L104007-L104009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104007-L104009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104007-L104009) · [Before (L104007-L104009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104007-L104009)

```diff
-       var QKU = "addMissingParam",
-         tKU = "addOptionalParam",
-         JKU = [eH.Expected_0_arguments_but_got_1.code];
+       var LiC = "addMissingParam",
+         liC = "addOptionalParam",
+         eiC = [By.Expected_0_arguments_but_got_1.code];
```

#### 2956. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104011` → after: `L104011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104011) · [Before (L104011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104011)

```diff
-       function yKU(UU, pU, aU) {
+       function siC(CC, FC, zC) {
```

#### 2957. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104015` → after: `L104015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104015) · [Before (L104015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104015)

```diff
-           XU = PU(cU.getTypeAtLocation(EU.expression).symbol.declarations, mKU);
+           cC = OC(wC.getTypeAtLocation(IC.expression).symbol.declarations, riC);
```

#### 2958. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104019` → after: `L104019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104019) · [Before (L104019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104019)

```diff
-         const HU = kKU(dU);
+         const yC = jiC(gC);
```

#### 2959. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104026` → after: `L104026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104026) · [Before (L104026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104026)

```diff
-         const nU = [dU, ...OKU(dU, XU)];
+         const MC = [gC, ...oiC(gC, cC)];
```

#### 2960. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104037` → after: `L104037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104037) · [Before (L104037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104037)

```diff
-             AU = oKU(cU, aU, dU);
+             nC = KiC(wC, zC, gC);
```

#### 2961. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104040-L104041` → after: `L104040-L104041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104040-L104041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104040-L104041) · [Before (L104040-L104041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104040-L104041)

```diff
-             declaration: pVU(HU, AU, void 0)
-           }), aVU(nU, MU) || hp(hU, {
+             declaration: FtC(yC, nC, void 0)
+           }), ztC(MC, NC) || GF(GC, {
```

#### 2962. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104043` → after: `L104043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104043) · [Before (L104043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104043)

```diff
-             declaration: pVU(HU, AU, IZ.createToken(58))
+             declaration: FtC(yC, nC, bx.createToken(58))
```

#### 2963. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104054` → after: `L104054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104054) · [Before (L104054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104054)

```diff
-       function kKU(UU) {
+       function jiC(CC) {
```

#### 2964. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104059` → after: `L104059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104059) · [Before (L104059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104059)

```diff
-       function oKU(UU, pU, aU) {
+       function KiC(CC, FC, zC) {
```

#### 2965. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104063` → after: `L104063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104063) · [Before (L104063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104063)

```diff
-       function gKU(UU, pU, aU, EU, cU, XU) {
+       function YiC(CC, FC, zC, IC, wC, cC) {
```

#### 2966. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104067-L104068` → after: `L104067-L104068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104067-L104068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104067-L104068) · [Before (L104067-L104068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104067-L104068)

```diff
-             sU = pnU(HU, pU, aU, EU);
-           vU(cU.parameters) ? UU.replaceNodeRangeWithNodes(HU, Wp(cU.parameters), Rp(cU.parameters), wKU(sU, dU, cU, XU), {
+             kC = FMC(yC, FC, zC, IC);
+           pC(wC.parameters) ? CC.replaceNodeRangeWithNodes(yC, WF(wC.parameters), HF(wC.parameters), AiC(kC, gC, wC, cC), {
```

#### 2967. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104071-L104073` → after: `L104071-L104073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104071-L104073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104071-L104073) · [Before (L104071-L104073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104071-L104073)

```diff
-             leadingTriviaOption: jIU.LeadingTriviaOption.IncludeAll,
-             trailingTriviaOption: jIU.TrailingTriviaOption.Include
-           }) : AU(wKU(sU, dU, cU, XU), ((pU, aU) => {
+             leadingTriviaOption: mbC.LeadingTriviaOption.IncludeAll,
+             trailingTriviaOption: mbC.TrailingTriviaOption.Include
+           }) : nC(AiC(kC, gC, wC, cC), ((FC, zC) => {
```

#### 2968. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104079` → after: `L104079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104079) · [Before (L104079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104079)

```diff
-       function mKU(UU) {
+       function riC(CC) {
```

#### 2969. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104091` → after: `L104091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104091) · [Before (L104091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104091)

```diff
-       function wKU(UU, pU, aU, EU) {
+       function AiC(CC, FC, zC, IC) {
```

#### 2970. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104099` → after: `L104099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104099) · [Before (L104099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104099)

```diff
-           cU.splice(XU, 0, IZ.updateParameterDeclaration(dU, dU.modifiers, dU.dotDotDotToken, dU.name, aU && aU.questionToken ? IZ.createToken(58) : dU.questionToken, EVU(UU, dU.type, pU), dU.initializer))
+           wC.splice(cC, 0, bx.updateParameterDeclaration(gC, gC.modifiers, gC.dotDotDotToken, gC.name, zC && zC.questionToken ? bx.createToken(58) : gC.questionToken, ItC(CC, gC.type, FC), gC.initializer))
```

#### 2971. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104104` → after: `L104104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104104) · [Before (L104104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104104)

```diff
-       function OKU(UU, pU) {
+       function oiC(CC, FC) {
```

#### 2972. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104107` → after: `L104107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104107) · [Before (L104107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104107)

```diff
-           if (UVU(EU)) {
+           if (CtC(IC)) {
```

#### 2973. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104116-L104117` → after: `L104116-L104117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104116-L104117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104116-L104117) · [Before (L104116-L104117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104116-L104117)

```diff
-       function UVU(UU) {
-         return mKU(UU) && void 0 === UU.body
+       function CtC(CC) {
+         return riC(CC) && void 0 === CC.body
```

#### 2974. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104120` → after: `L104120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104120) · [Before (L104120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104120)

```diff
-       function pVU(UU, pU, aU) {
+       function FtC(CC, FC, zC) {
```

#### 2975. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104124` → after: `L104124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104124) · [Before (L104124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104124)

```diff
-       function aVU(UU, pU) {
+       function ztC(CC, FC) {
```

#### 2976. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104128-L104130` → after: `L104128-L104130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104128-L104130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104128-L104130) · [Before (L104128-L104130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104128-L104130)

```diff
-       function EVU(UU, pU, aU) {
-         const EU = VrU(pU, aU);
-         return EU ? (CrU(UU, EU.symbols), EU.typeNode) : pU
+       function ItC(CC, FC, zC) {
+         const IC = tUC(FC, zC);
+         return IC ? (fUC(CC, IC.symbols), IC.typeNode) : FC
```

#### 2977. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104132-L104134` → after: `L104132-L104134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104132-L104134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104132-L104134) · [Before (L104132-L104134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104132-L104134)

```diff
-       ThU({
-         errorCodes: JKU,
-         fixIds: [QKU, tKU],
+       SGC({
+         errorCodes: eiC,
+         fixIds: [LiC, liC],
```

#### 2978. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104136` → after: `L104136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104136) · [Before (L104136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104136)

```diff
-           const pU = yKU(UU.sourceFile, UU.program, UU.span.start);
+           const FC = siC(CC.sourceFile, CC.program, CC.span.start);
```

#### 2979. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104144` → after: `L104144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104144) · [Before (L104144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104144)

```diff
-           return vU(cU) && hp(dU, bhU(QKU, jIU.ChangeTracker.with(UU, (pU => gKU(pU, UU.program, UU.preferences, UU.host, EU, cU))), [vU(cU) > 1 ? eH.Add_missing_parameters_to_0 : eH.Add_missing_parameter_to_0, aU], QKU, eH.Add_all_missing_parameters)), vU(XU) && hp(dU, bhU(tKU,  … [truncated]
+           return pC(wC) && GF(gC, JGC(LiC, mbC.ChangeTracker.with(CC, (FC => YiC(FC, CC.program, CC.preferences, CC.host, IC, wC))), [pC(wC) > 1 ? By.Add_missing_parameters_to_0 : By.Add_missing_parameter_to_0, zC], LiC, By.Add_all_missing_parameters)), pC(cC) && GF(gC, JGC(liC,  … [truncated]
```

#### 2980. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104146-L104147` → after: `L104146-L104147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104146-L104147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104146-L104147) · [Before (L104146-L104147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104146-L104147)

```diff
-         getAllCodeActions: UU => PhU(UU, JKU, ((pU, aU) => {
-           const EU = yKU(UU.sourceFile, UU.program, aU.start);
+         getAllCodeActions: CC => OGC(CC, eiC, ((FC, zC) => {
+           const IC = siC(CC.sourceFile, CC.program, zC.start);
```

#### 2981. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104154` → after: `L104154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104154) · [Before (L104154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104154)

```diff
-             UU.fixId === QKU && gKU(pU, UU.program, UU.preferences, UU.host, aU, cU), UU.fixId === tKU && gKU(pU, UU.program, UU.preferences, UU.host, aU, XU)
+             CC.fixId === LiC && YiC(FC, CC.program, CC.preferences, CC.host, zC, wC), CC.fixId === liC && YiC(FC, CC.program, CC.preferences, CC.host, zC, cC)
```

#### 2982. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104158-L104161` → after: `L104158-L104161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104158-L104161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104158-L104161) · [Before (L104158-L104161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104158-L104161)

```diff
-       var cVU = "installTypesPackage",
-         XVU = eH.Cannot_find_module_0_or_its_corresponding_type_declarations.code,
-         dVU = eH.This_JSX_tag_requires_the_module_path_0_to_exist_but_none_could_be_found_Make_sure_you_have_types_for_the_appropriate_package_installed.code,
-         HVU = [XVU, eH.Could_not_find_a_declaration_file_for_module_0_1_implicitly_has_an_any_type.code, dVU];
+       var wtC = "installTypesPackage",
+         ctC = By.Cannot_find_module_0_or_its_corresponding_type_declarations.code,
+         gtC = By.This_JSX_tag_requires_the_module_path_0_to_exist_but_none_could_be_found_Make_sure_you_have_types_for_the_appropriate_package_installed.code,
+         ytC = [ctC, By.Could_not_find_a_declaration_file_for_module_0_1_implicitly_has_an_any_type.code, gtC];
```

#### 2983. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104163` → after: `L104163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104163) · [Before (L104163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104163)

```diff
-       function sVU(UU, pU) {
+       function ktC(CC, FC) {
```

#### 2984. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104171` → after: `L104171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104171) · [Before (L104171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104171)

```diff
-       function hVU(UU, pU) {
+       function GtC(CC, FC) {
```

#### 2985. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104181` → after: `L104181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104181) · [Before (L104181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104181)

```diff
-       function DVU(UU, pU, aU) {
+       function vtC(CC, FC, zC) {
```

#### 2986. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104183` → after: `L104183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104183) · [Before (L104183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104183)

```diff
-         return aU === XVU ? LI.has(UU) ? "@types/node" : void 0 : (null == (EU = pU.isKnownTypesPackageName) ? void 0 : EU.call(pU, UU)) ? Bt(UU) : void 0
+         return zC === ctC ? db.has(CC) ? "@types/node" : void 0 : (null == (IC = FC.isKnownTypesPackageName) ? void 0 : IC.call(FC, CC)) ? Ql(CC) : void 0
```

#### 2987. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104185-L104186` → after: `L104185-L104186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104185-L104186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104185-L104186) · [Before (L104185-L104186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104185-L104186)

```diff
-       ThU({
-         errorCodes: HVU,
+       SGC({
+         errorCodes: ytC,
```

#### 2988. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104195` → after: `L104195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104195) · [Before (L104195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104195)

```diff
-           } = UU, XU = cU === dVU ? yR(UU.program.getCompilerOptions(), aU) : hVU(aU, EU);
+           } = CC, cC = wC === gtC ? sH(CC.program.getCompilerOptions(), zC) : GtC(zC, IC);
```

#### 2989. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104197-L104198` → after: `L104197-L104198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104197-L104198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104197-L104198) · [Before (L104197-L104198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104197-L104198)

```diff
-           const dU = DVU(XU, pU, cU);
-           return void 0 === dU ? [] : [bhU("fixCannotFindModule", [], [eH.Install_0, dU], cVU, eH.Install_all_missing_types_packages, sVU(aU.fileName, dU))]
+           const gC = vtC(cC, FC, wC);
+           return void 0 === gC ? [] : [JGC("fixCannotFindModule", [], [By.Install_0, gC], wtC, By.Install_all_missing_types_packages, ktC(zC.fileName, gC))]
```

#### 2990. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104200-L104202` → after: `L104200-L104202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104200-L104202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104200-L104202) · [Before (L104200-L104202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104200-L104202)

```diff
-         fixIds: [cVU],
-         getAllCodeActions: UU => PhU(UU, HVU, ((pU, aU, EU) => {
-           const cU = hVU(aU.file, aU.start);
+         fixIds: [wtC],
+         getAllCodeActions: CC => OGC(CC, ytC, ((FC, zC, IC) => {
+           const wC = GtC(zC.file, zC.start);
```

#### 2991. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104204-L104206` → after: `L104204-L104206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104204-L104206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104204-L104206) · [Before (L104204-L104206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104204-L104206)

```diff
-             case cVU: {
-               const pU = DVU(cU, UU.host, aU.code);
-               pU && EU.push(sVU(aU.file.fileName, pU));
+             case wtC: {
+               const FC = vtC(wC, CC.host, zC.code);
+               FC && IC.push(ktC(zC.file.fileName, FC));
```

#### 2992. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104210` → after: `L104210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104210) · [Before (L104210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104210)

```diff
-               WE.fail(`Bad fixId: ${UU.fixId}`)
+               PI.fail(`Bad fixId: ${CC.fixId}`)
```

#### 2993. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104214-L104215` → after: `L104214-L104215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104214-L104215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104214-L104215) · [Before (L104214-L104215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104214-L104215)

```diff
-       var vVU = [eH.Non_abstract_class_0_does_not_implement_inherited_abstract_member_1_from_class_2.code, eH.Non_abstract_class_0_is_missing_implementations_for_the_following_members_of_1_Colon_2.code, eH.Non_abstract_class_0_is_missing_implementations_for_the_following_members_ … [truncated]
-         AVU = "fixClassDoesntImplementInheritedAbstractMember";
+       var ptC = [By.Non_abstract_class_0_does_not_implement_inherited_abstract_member_1_from_class_2.code, By.Non_abstract_class_0_is_missing_implementations_for_the_following_members_of_1_Colon_2.code, By.Non_abstract_class_0_is_missing_implementations_for_the_following_members_ … [truncated]
+         ntC = "fixClassDoesntImplementInheritedAbstractMember";
```

#### 2994. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104217` → after: `L104217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104217) · [Before (L104217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104217)

```diff
-       function nVU(UU, pU) {
+       function MtC(CC, FC) {
```

#### 2995. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104221` → after: `L104221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104221) · [Before (L104221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104221)

```diff
-       function MVU(UU, pU, aU, EU, cU) {
+       function NtC(CC, FC, zC, IC, wC) {
```

#### 2996. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104225-L104227` → after: `L104225-L104227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104225-L104227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104225-L104227) · [Before (L104225-L104227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104225-L104227)

```diff
-           sU = dU.getPropertiesOfType(HU).filter(KVU),
-           hU = pnU(pU, aU.program, cU, aU.host);
-         QCU(UU, sU, pU, aU, cU, hU, (aU => EU.insertMemberAtStart(pU, UU, aU))), hU.writeFixes(EU)
+           kC = gC.getPropertiesOfType(yC).filter(itC),
+           GC = FMC(FC, zC.program, wC, zC.host);
+         LfC(CC, kC, FC, zC, wC, GC, (zC => IC.insertMemberAtStart(FC, CC, zC))), GC.writeFixes(IC)
```

#### 2997. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104230` → after: `L104230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104230) · [Before (L104230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104230)

```diff
-       function KVU(UU) {
+       function itC(CC) {
```

#### 2998. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104234-L104235` → after: `L104234-L104235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104234-L104235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104234-L104235) · [Before (L104234-L104235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104234-L104235)

```diff
-       ThU({
-         errorCodes: vVU,
+       SGC({
+         errorCodes: ptC,
```

#### 2999. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104240-L104241` → after: `L104240-L104241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104240-L104241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104240-L104241) · [Before (L104240-L104241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104240-L104241)

```diff
-           } = UU, EU = jIU.ChangeTracker.with(UU, (EU => MVU(nVU(pU, aU.start), pU, UU, EU, UU.preferences)));
-           return 0 === EU.length ? void 0 : [bhU(AVU, EU, eH.Implement_inherited_abstract_class, AVU, eH.Implement_all_inherited_abstract_classes)]
+           } = CC, IC = mbC.ChangeTracker.with(CC, (IC => NtC(MtC(FC, zC.start), FC, CC, IC, CC.preferences)));
+           return 0 === IC.length ? void 0 : [JGC(ntC, IC, By.Implement_inherited_abstract_class, ntC, By.Implement_all_inherited_abstract_classes)]
```

#### 3000. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104243` → after: `L104243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104243) · [Before (L104243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104243)

```diff
-         fixIds: [AVU],
+         fixIds: [ntC],
```

#### 3001. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104246-L104248` → after: `L104246-L104248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104246-L104248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104246-L104248) · [Before (L104246-L104248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104246-L104248)

```diff
-           return PhU(UU, vVU, ((aU, EU) => {
-             const cU = nVU(EU.file, EU.start);
-             vl(pU, Vy(cU)) && MVU(cU, UU.sourceFile, UU, aU, UU.preferences)
+           return OGC(CC, ptC, ((zC, IC) => {
+             const wC = MtC(IC.file, IC.start);
+             pa(FC, fs(wC)) && NtC(wC, CC.sourceFile, CC, zC, CC.preferences)
```

#### 3002. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104252-L104253` → after: `L104252-L104253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104252-L104253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104252-L104253) · [Before (L104252-L104253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104252-L104253)

```diff
-       var VVU = "classSuperMustPrecedeThisAccess",
-         bVU = [eH.super_must_be_called_before_accessing_this_in_the_constructor_of_a_derived_class.code];
+       var ttC = "classSuperMustPrecedeThisAccess",
+         JtC = [By.super_must_be_called_before_accessing_this_in_the_constructor_of_a_derived_class.code];
```

#### 3003. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104255` → after: `L104255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104255) · [Before (L104255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104255)

```diff
-       function CVU(UU, pU, aU, EU) {
+       function ftC(CC, FC, zC, IC) {
```

#### 3004. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104259` → after: `L104259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104259) · [Before (L104259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104259)

```diff
-       function rVU(UU, pU) {
+       function UtC(CC, FC) {
```

#### 3005. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104263` → after: `L104263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104263) · [Before (L104263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104263)

```diff
-           cU = TVU(EU.body);
+           wC = StC(IC.body);
```

#### 3006. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104270-L104271` → after: `L104270-L104271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104270-L104271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104270-L104271) · [Before (L104270-L104271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104270-L104271)

```diff
-       function TVU(UU) {
-         return Vu(UU) && rV(UU.expression) ? UU : ov(UU) ? void 0 : XS(UU, TVU)
+       function StC(CC) {
+         return tD(CC) && ft(CC.expression) ? CC : ep(CC) ? void 0 : yT(CC, StC)
```

#### 3007. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104273-L104274` → after: `L104273-L104274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104273-L104274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104273-L104274) · [Before (L104273-L104274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104273-L104274)

```diff
-       ThU({
-         errorCodes: bVU,
+       SGC({
+         errorCodes: JtC,
```

#### 3008. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104279` → after: `L104279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104279) · [Before (L104279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104279)

```diff
-           } = UU, EU = rVU(pU, aU.start);
+           } = CC, IC = UtC(FC, zC.start);
```

#### 3009. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104284-L104285` → after: `L104284-L104285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104284-L104285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104284-L104285) · [Before (L104284-L104285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104284-L104285)

```diff
-           } = EU, dU = jIU.ChangeTracker.with(UU, (UU => CVU(UU, pU, cU, XU)));
-           return [bhU(VVU, dU, eH.Make_super_call_the_first_statement_in_the_constructor, VVU, eH.Make_all_super_calls_the_first_statement_in_their_constructor)]
+           } = IC, gC = mbC.ChangeTracker.with(CC, (CC => ftC(CC, FC, wC, cC)));
+           return [JGC(ttC, gC, By.Make_super_call_the_first_statement_in_the_constructor, ttC, By.Make_all_super_calls_the_first_statement_in_their_constructor)]
```

#### 3010. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104287` → after: `L104287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104287) · [Before (L104287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104287)

```diff
-         fixIds: [VVU],
+         fixIds: [ttC],
```

#### 3011. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104292-L104293` → after: `L104292-L104293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104292-L104293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104292-L104293) · [Before (L104292-L104293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104292-L104293)

```diff
-           return PhU(UU, bVU, ((UU, EU) => {
-             const cU = rVU(EU.file, EU.start);
+           return OGC(CC, JtC, ((CC, IC) => {
+             const wC = UtC(IC.file, IC.start);
```

#### 3012. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104299` → after: `L104299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104299) · [Before (L104299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104299)

```diff
-             vl(aU, Vy(XU.parent)) && CVU(UU, pU, XU, dU)
+             pa(zC, fs(cC.parent)) && ftC(CC, FC, cC, gC)
```

#### 3013. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104303-L104304` → after: `L104303-L104304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104303-L104304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104303-L104304) · [Before (L104303-L104304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104303-L104304)

```diff
-       var fVU = "constructorForDerivedNeedSuperCall",
-         WVU = [eH.Constructors_for_derived_classes_must_contain_a_super_call.code];
+       var PtC = "constructorForDerivedNeedSuperCall",
+         WtC = [By.Constructors_for_derived_classes_must_contain_a_super_call.code];
```

#### 3014. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104306` → after: `L104306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104306) · [Before (L104306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104306)

```diff
-       function qVU(UU, pU) {
+       function VtC(CC, FC) {
```

#### 3015. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104311` → after: `L104311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104311) · [Before (L104311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104311)

```diff
-       function lVU(UU, pU, aU) {
+       function atC(CC, FC, zC) {
```

#### 3016. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104315-L104316` → after: `L104315-L104316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104315-L104316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104315-L104316) · [Before (L104315-L104316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104315-L104316)

```diff
-       ThU({
-         errorCodes: WVU,
+       SGC({
+         errorCodes: WtC,
```

#### 3017. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104321-L104322` → after: `L104321-L104322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104321-L104322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104321-L104322) · [Before (L104321-L104322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104321-L104322)

```diff
-           } = UU, EU = qVU(pU, aU.start), cU = jIU.ChangeTracker.with(UU, (UU => lVU(UU, pU, EU)));
-           return [bhU(fVU, cU, eH.Add_missing_super_call, fVU, eH.Add_all_missing_super_calls)]
+           } = CC, IC = VtC(FC, zC.start), wC = mbC.ChangeTracker.with(CC, (CC => atC(CC, FC, IC)));
+           return [JGC(PtC, wC, By.Add_missing_super_call, PtC, By.Add_all_missing_super_calls)]
```

#### 3018. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104324-L104325` → after: `L104324-L104325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104324-L104325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104324-L104325) · [Before (L104324-L104325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104324-L104325)

```diff
-         fixIds: [fVU],
-         getAllCodeActions: UU => PhU(UU, WVU, ((pU, aU) => lVU(pU, UU.sourceFile, qVU(aU.file, aU.start))))
+         fixIds: [PtC],
+         getAllCodeActions: CC => OGC(CC, WtC, ((FC, zC) => atC(FC, CC.sourceFile, VtC(zC.file, zC.start))))
```

#### 3019. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104327-L104328` → after: `L104327-L104328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104327-L104328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104327-L104328) · [Before (L104327-L104328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104327-L104328)

```diff
-       var RVU = "fixEnableJsxFlag",
-         FVU = [eH.Cannot_use_JSX_unless_the_jsx_flag_is_provided.code];
+       var HtC = "fixEnableJsxFlag",
+         RtC = [By.Cannot_use_JSX_unless_the_jsx_flag_is_provided.code];
```

#### 3020. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104330-L104331` → after: `L104330-L104331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104330-L104331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104330-L104331) · [Before (L104330-L104331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104330-L104331)

```diff
-       function PVU(UU, pU) {
-         nrU(UU, pU, "jsx", IZ.createStringLiteral("react"))
+       function OtC(CC, FC) {
+         MUC(CC, FC, "jsx", bx.createStringLiteral("react"))
```

#### 3021. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104333-L104334` → after: `L104333-L104334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104333-L104334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104333-L104334) · [Before (L104333-L104334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104333-L104334)

```diff
-       ThU({
-         errorCodes: FVU,
+       SGC({
+         errorCodes: RtC,
```

#### 3022. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104340-L104341` → after: `L104340-L104341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104340-L104341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104340-L104341) · [Before (L104340-L104341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104340-L104341)

```diff
-           const aU = jIU.ChangeTracker.with(UU, (UU => PVU(UU, pU)));
-           return [VhU(RVU, aU, eH.Enable_the_jsx_flag_in_your_configuration_file)]
+           const zC = mbC.ChangeTracker.with(CC, (CC => OtC(CC, FC)));
+           return [tGC(HtC, zC, By.Enable_the_jsx_flag_in_your_configuration_file)]
```

#### 3023. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104343-L104344` → after: `L104343-L104344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104343-L104344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104343-L104344) · [Before (L104343-L104344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104343-L104344)

```diff
-         fixIds: [RVU],
-         getAllCodeActions: UU => PhU(UU, FVU, (pU => {
+         fixIds: [HtC],
+         getAllCodeActions: CC => OGC(CC, RtC, (FC => {
```

#### 3024. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104348` → after: `L104348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104348) · [Before (L104348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104348)

```diff
-           void 0 !== aU && PVU(pU, aU)
+           void 0 !== zC && OtC(FC, zC)
```

#### 3025. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104351-L104352` → after: `L104351-L104352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104351-L104352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104351-L104352) · [Before (L104351-L104352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104351-L104352)

```diff
-       var IVU = "fixNaNEquality",
-         ZVU = [eH.This_condition_will_always_return_0.code];
+       var btC = "fixNaNEquality",
+         xtC = [By.This_condition_will_always_return_0.code];
```

#### 3026. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104354` → after: `L104354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104354) · [Before (L104354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104354)

```diff
-       function xVU(UU, pU, aU) {
+       function ZtC(CC, FC, zC) {
```

#### 3027. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104359` → after: `L104359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104359) · [Before (L104359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104359)

```diff
-         const XU = rrU(cU.file, xh(cU.start, cU.length));
+         const cC = UUC(wC.file, RG(wC.start, wC.length));
```

#### 3028. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104361` → after: `L104361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104361) · [Before (L104361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104361)

```diff
-           suggestion: BVU(cU.messageText),
+           suggestion: QtC(wC.messageText),
```

#### 3029. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104367` → after: `L104367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104367) · [Before (L104367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104367)

```diff
-       function zVU(UU, pU, aU, EU) {
+       function EtC(CC, FC, zC, IC) {
```

#### 3030. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104373` → after: `L104373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104373) · [Before (L104373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104373)

```diff
-       function BVU(UU) {
+       function QtC(CC) {
```

#### 3031. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104377-L104378` → after: `L104377-L104378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104377-L104378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104377-L104378) · [Before (L104377-L104378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104377-L104378)

```diff
-       ThU({
-         errorCodes: ZVU,
+       SGC({
+         errorCodes: xtC,
```

#### 3032. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104384` → after: `L104384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104384) · [Before (L104384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104384)

```diff
-           } = UU, cU = xVU(EU, pU, aU);
+           } = CC, wC = ZtC(IC, FC, zC);
```

#### 3033. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104390-L104391` → after: `L104390-L104391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104390-L104391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104390-L104391) · [Before (L104390-L104391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104390-L104391)

```diff
-           } = cU, sU = jIU.ChangeTracker.with(UU, (UU => zVU(UU, pU, HU, dU)));
-           return [bhU(IVU, sU, [eH.Use_0, XU], IVU, eH.Use_Number_isNaN_in_all_conditions)]
+           } = wC, kC = mbC.ChangeTracker.with(CC, (CC => EtC(CC, FC, yC, gC)));
+           return [JGC(btC, kC, [By.Use_0, cC], btC, By.Use_Number_isNaN_in_all_conditions)]
```

#### 3034. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104393-L104396` → after: `L104393-L104396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104393-L104396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104393-L104396) · [Before (L104393-L104396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104393-L104396)

```diff
-         fixIds: [IVU],
-         getAllCodeActions: UU => PhU(UU, ZVU, ((pU, aU) => {
-           const EU = xVU(UU.program, aU.file, xh(aU.start, aU.length));
-           EU && zVU(pU, aU.file, EU.arg, EU.expression)
+         fixIds: [btC],
+         getAllCodeActions: CC => OGC(CC, xtC, ((FC, zC) => {
+           const IC = ZtC(CC.program, zC.file, RG(zC.start, zC.length));
+           IC && EtC(FC, zC.file, IC.arg, IC.expression)
```

#### 3035. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104398` → after: `L104398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104398) · [Before (L104398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104398)

```diff
-       }), ThU({
+       }), SGC({
```

#### 3036. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104409-L104410` → after: `L104409-L104410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104409-L104410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104409-L104410) · [Before (L104409-L104410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104409-L104410)

```diff
-             const pU = jIU.ChangeTracker.with(UU, (UU => {
-               nrU(UU, aU, "module", IZ.createStringLiteral("esnext"))
+             const FC = mbC.ChangeTracker.with(CC, (CC => {
+               MUC(CC, zC, "module", bx.createStringLiteral("esnext"))
```

#### 3037. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104412` → after: `L104412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104412) · [Before (L104412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104412)

```diff
-             EU.push(VhU("fixModuleOption", pU, [eH.Set_the_module_option_in_your_configuration_file_to_0, "esnext"]))
+             IC.push(tGC("fixModuleOption", FC, [By.Set_the_module_option_in_your_configuration_file_to_0, "esnext"]))
```

#### 3038. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104416` → after: `L104416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104416) · [Before (L104416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104416)

```diff
-             const pU = jIU.ChangeTracker.with(UU, (UU => {
+             const FC = mbC.ChangeTracker.with(CC, (CC => {
```

#### 3039. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104421` → after: `L104421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104421) · [Before (L104421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104421)

```diff
-               1 === cU && pU.push(["module", IZ.createStringLiteral("commonjs")]), ArU(UU, aU, pU)
+               1 === wC && FC.push(["module", bx.createStringLiteral("commonjs")]), nUC(CC, zC, FC)
```

#### 3040. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104423` → after: `L104423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104423) · [Before (L104423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104423)

```diff
-             EU.push(VhU("fixTargetOption", pU, [eH.Set_the_target_option_in_your_configuration_file_to_0, "es2017"]))
+             IC.push(tGC("fixTargetOption", FC, [By.Set_the_target_option_in_your_configuration_file_to_0, "es2017"]))
```

#### 3041. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104425` → after: `L104425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104425) · [Before (L104425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104425)

```diff
-           return EU.length ? EU : void 0
+           return IC.length ? IC : void 0
```

#### 3042. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104428-L104429` → after: `L104428-L104429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104428-L104429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104428-L104429) · [Before (L104428-L104429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104428-L104429)

```diff
-       var uVU = "fixPropertyAssignment",
-         YVU = [eH.Did_you_mean_to_use_a_Colon_An_can_only_follow_a_property_name_when_the_containing_object_literal_is_part_of_a_destructuring_pattern.code];
+       var DtC = "fixPropertyAssignment",
+         utC = [By.Did_you_mean_to_use_a_Colon_An_can_only_follow_a_property_name_when_the_containing_object_literal_is_part_of_a_destructuring_pattern.code];
```

#### 3043. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104431` → after: `L104431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104431) · [Before (L104431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104431)

```diff
-       function NVU(UU, pU, aU) {
+       function qtC(CC, FC, zC) {
```

#### 3044. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104435` → after: `L104435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104435) · [Before (L104435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104435)

```diff
-       function LVU(UU, pU) {
+       function dtC(CC, FC) {
```

#### 3045. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104438-L104440` → after: `L104438-L104440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104438-L104440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104438-L104440) · [Before (L104438-L104440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104438-L104440)

```diff
-       ThU({
-         errorCodes: YVU,
-         fixIds: [uVU],
+       SGC({
+         errorCodes: utC,
+         fixIds: [DtC],
```

#### 3046. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104445-L104446` → after: `L104445-L104446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104445-L104446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104445-L104446) · [Before (L104445-L104446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104445-L104446)

```diff
-           } = UU, EU = LVU(pU, aU.start), cU = jIU.ChangeTracker.with(UU, (pU => NVU(pU, UU.sourceFile, EU)));
-           return [bhU(uVU, cU, [eH.Change_0_to_1, "=", ":"], uVU, [eH.Switch_each_misused_0_to_1, "=", ":"])]
+           } = CC, IC = dtC(FC, zC.start), wC = mbC.ChangeTracker.with(CC, (FC => qtC(FC, CC.sourceFile, IC)));
+           return [JGC(DtC, wC, [By.Change_0_to_1, "=", ":"], DtC, [By.Switch_each_misused_0_to_1, "=", ":"])]
```

#### 3047. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104448` → after: `L104448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104448) · [Before (L104448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104448)

```diff
-         getAllCodeActions: UU => PhU(UU, YVU, ((UU, pU) => NVU(UU, pU.file, LVU(pU.file, pU.start))))
+         getAllCodeActions: CC => OGC(CC, utC, ((CC, FC) => qtC(CC, FC.file, dtC(FC.file, FC.start))))
```

#### 3048. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104450-L104451` → after: `L104450-L104451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104450-L104451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104450-L104451) · [Before (L104450-L104451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104450-L104451)

```diff
-       var GVU = "extendsInterfaceBecomesImplements",
-         SVU = [eH.Cannot_extend_an_interface_0_Did_you_mean_implements.code];
+       var htC = "extendsInterfaceBecomesImplements",
+         TtC = [By.Cannot_extend_an_interface_0_Did_you_mean_implements.code];
```

#### 3049. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104453` → after: `L104453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104453) · [Before (L104453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104453)

```diff
-       function iVU(UU, pU) {
+       function BtC(CC, FC) {
```

#### 3050. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104462` → after: `L104462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104462) · [Before (L104462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104462)

```diff
-       function jVU(UU, pU, aU, EU) {
+       function XtC(CC, FC, zC, IC) {
```

#### 3051. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104479-L104480` → after: `L104479-L104480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104479-L104480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104479-L104480) · [Before (L104479-L104480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104479-L104480)

```diff
-       ThU({
-         errorCodes: SVU,
+       SGC({
+         errorCodes: TtC,
```

#### 3052. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104484` → after: `L104484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104484) · [Before (L104484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104484)

```diff
-           } = UU, aU = iVU(pU, UU.span.start);
+           } = CC, zC = BtC(FC, CC.span.start);
```

#### 3053. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104489-L104490` → after: `L104489-L104490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104489-L104490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104489-L104490) · [Before (L104489-L104490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104489-L104490)

```diff
-           } = aU, XU = jIU.ChangeTracker.with(UU, (UU => jVU(UU, pU, EU, cU)));
-           return [bhU(GVU, XU, eH.Change_extends_to_implements, GVU, eH.Change_all_extended_interfaces_to_implements)]
+           } = zC, cC = mbC.ChangeTracker.with(CC, (CC => XtC(CC, FC, IC, wC)));
+           return [JGC(htC, cC, By.Change_extends_to_implements, htC, By.Change_all_extended_interfaces_to_implements)]
```

#### 3054. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104492-L104495` → after: `L104492-L104495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104492-L104495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104492-L104495) · [Before (L104492-L104495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104492-L104495)

```diff
-         fixIds: [GVU],
-         getAllCodeActions: UU => PhU(UU, SVU, ((UU, pU) => {
-           const aU = iVU(pU.file, pU.start);
-           aU && jVU(UU, pU.file, aU.extendsToken, aU.heritageClauses)
+         fixIds: [htC],
+         getAllCodeActions: CC => OGC(CC, TtC, ((CC, FC) => {
+           const zC = BtC(FC.file, FC.start);
+           zC && XtC(CC, FC.file, zC.extendsToken, zC.heritageClauses)
```

#### 3055. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104498-L104500` → after: `L104498-L104500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104498-L104500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104498-L104500) · [Before (L104498-L104500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104498-L104500)

```diff
-       var eVU = "forgottenThisPropertyAccess",
-         QVU = eH.Cannot_find_name_0_Did_you_mean_the_static_member_1_0.code,
-         tVU = [eH.Cannot_find_name_0_Did_you_mean_the_instance_member_this_0.code, eH.Private_identifiers_are_only_allowed_in_class_bodies_and_may_only_be_used_as_part_of_a_class_member_declaration_property_access_or_on_the_left_hand_side_of_an_in_expression.code, QVU];
+       var mtC = "forgottenThisPropertyAccess",
+         LtC = By.Cannot_find_name_0_Did_you_mean_the_static_member_1_0.code,
+         ltC = [By.Cannot_find_name_0_Did_you_mean_the_instance_member_this_0.code, By.Private_identifiers_are_only_allowed_in_class_bodies_and_may_only_be_used_as_part_of_a_class_member_declaration_property_access_or_on_the_left_hand_side_of_an_in_expression.code, LtC];
```

#### 3056. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104502` → after: `L104502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104502) · [Before (L104502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104502)

```diff
-       function JVU(UU, pU, aU) {
+       function etC(CC, FC, zC) {
```

#### 3057. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104506` → after: `L104506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104506) · [Before (L104506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104506)

```diff
-           className: aU === QVU ? sb(EU).name.text : void 0
+           className: zC === LtC ? kJ(IC).name.text : void 0
```

#### 3058. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104510` → after: `L104510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104510) · [Before (L104510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104510)

```diff
-       function yVU(UU, pU, aU) {
+       function stC(CC, FC, zC) {
```

#### 3059. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104517-L104518` → after: `L104517-L104518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104517-L104518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104517-L104518) · [Before (L104517-L104518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104517-L104518)

```diff
-       ThU({
-         errorCodes: tVU,
+       SGC({
+         errorCodes: ltC,
```

#### 3060. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104522` → after: `L104522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104522) · [Before (L104522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104522)

```diff
-           } = UU, aU = JVU(pU, UU.span.start, UU.errorCode);
+           } = CC, zC = etC(FC, CC.span.start, CC.errorCode);
```

#### 3061. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104524-L104525` → after: `L104524-L104525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104524-L104525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104524-L104525) · [Before (L104524-L104525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104524-L104525)

```diff
-           const EU = jIU.ChangeTracker.with(UU, (UU => yVU(UU, pU, aU)));
-           return [bhU(eVU, EU, [eH.Add_0_to_unresolved_variable, aU.className || "this"], eVU, eH.Add_qualifier_to_all_unresolved_variables_matching_a_member_name)]
+           const IC = mbC.ChangeTracker.with(CC, (CC => stC(CC, FC, zC)));
+           return [JGC(mtC, IC, [By.Add_0_to_unresolved_variable, zC.className || "this"], mtC, By.Add_qualifier_to_all_unresolved_variables_matching_a_member_name)]
```

#### 3062. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104527-L104530` → after: `L104527-L104530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104527-L104530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104527-L104530) · [Before (L104527-L104530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104527-L104530)

```diff
-         fixIds: [eVU],
-         getAllCodeActions: UU => PhU(UU, tVU, ((pU, aU) => {
-           const EU = JVU(aU.file, aU.start, aU.code);
-           EU && yVU(pU, UU.sourceFile, EU)
+         fixIds: [mtC],
+         getAllCodeActions: CC => OGC(CC, ltC, ((FC, zC) => {
+           const IC = etC(zC.file, zC.start, zC.code);
+           IC && stC(FC, CC.sourceFile, IC)
```

#### 3063. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104533-L104538` → after: `L104533-L104538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104533-L104538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104533-L104538) · [Before (L104533-L104538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104533-L104538)

```diff
-       var kVU = "fixInvalidJsxCharacters_expression",
-         oVU = "fixInvalidJsxCharacters_htmlEntity",
-         gVU = [eH.Unexpected_token_Did_you_mean_or_gt.code, eH.Unexpected_token_Did_you_mean_or_rbrace.code];
-       ThU({
-         errorCodes: gVU,
-         fixIds: [kVU, oVU],
+       var jtC = "fixInvalidJsxCharacters_expression",
+         KtC = "fixInvalidJsxCharacters_htmlEntity",
+         YtC = [By.Unexpected_token_Did_you_mean_or_gt.code, By.Unexpected_token_Did_you_mean_or_rbrace.code];
+       SGC({
+         errorCodes: YtC,
+         fixIds: [jtC, KtC],
```

#### 3064. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104544-L104545` → after: `L104544-L104545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104544-L104545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104544-L104545) · [Before (L104544-L104545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104544-L104545)

```diff
-           } = UU, cU = jIU.ChangeTracker.with(UU, (UU => OVU(UU, aU, pU, EU.start, !1))), XU = jIU.ChangeTracker.with(UU, (UU => OVU(UU, aU, pU, EU.start, !0)));
-           return [bhU(kVU, cU, eH.Wrap_invalid_character_in_an_expression_container, kVU, eH.Wrap_all_invalid_characters_in_an_expression_container), bhU(oVU, XU, eH.Convert_invalid_character_to_its_html_entity_code, oVU, eH.Convert_all_invalid_characters_to_HTML_entity_code)]
+           } = CC, wC = mbC.ChangeTracker.with(CC, (CC => otC(CC, zC, FC, IC.start, !1))), cC = mbC.ChangeTracker.with(CC, (CC => otC(CC, zC, FC, IC.start, !0)));
+           return [JGC(jtC, wC, By.Wrap_invalid_character_in_an_expression_container, jtC, By.Wrap_all_invalid_characters_in_an_expression_container), JGC(KtC, cC, By.Convert_invalid_character_to_its_html_entity_code, KtC, By.Convert_all_invalid_characters_to_HTML_entity_code)]
```

#### 3065. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104547` → after: `L104547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104547) · [Before (L104547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104547)

```diff
-         getAllCodeActions: UU => PhU(UU, gVU, ((pU, aU) => OVU(pU, UU.preferences, aU.file, aU.start, UU.fixId === oVU)))
+         getAllCodeActions: CC => OGC(CC, YtC, ((FC, zC) => otC(FC, CC.preferences, zC.file, zC.start, CC.fixId === KtC)))
```

#### 3066. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104549` → after: `L104549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104549) · [Before (L104549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104549)

```diff
-       var mVU = {
+       var rtC = {
```

#### 3067. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104554-L104555` → after: `L104554-L104555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104554-L104555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104554-L104555) · [Before (L104554-L104555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104554-L104555)

```diff
-       function wVU(UU) {
-         return Np(mVU, UU)
+       function AtC(CC) {
+         return uF(rtC, CC)
```

#### 3068. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104558` → after: `L104558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104558) · [Before (L104558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104558)

```diff
-       function OVU(UU, pU, aU, EU, cU) {
+       function otC(CC, FC, zC, IC, wC) {
```

#### 3069. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104560-L104561` → after: `L104560-L104561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104560-L104561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104560-L104561) · [Before (L104560-L104561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104560-L104561)

```diff
-         if (!wVU(XU)) return;
-         const dU = cU ? mVU[XU] : `{${p2(aU,pU,XU)}}`;
+         if (!AtC(cC)) return;
+         const gC = wC ? rtC[cC] : `{${z_(zC,FC,cC)}}`;
```

#### 3070. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104567-L104569` → after: `L104567-L104569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104567-L104569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104567-L104569) · [Before (L104567-L104569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104567-L104569)

```diff
-       var UbU = "deleteUnmatchedParameter",
-         pbU = "renameUnmatchedParameter",
-         abU = [eH.JSDoc_param_tag_has_name_0_but_there_is_no_parameter_with_that_name.code];
+       var CJC = "deleteUnmatchedParameter",
+         FJC = "renameUnmatchedParameter",
+         zJC = [By.JSDoc_param_tag_has_name_0_but_there_is_no_parameter_with_that_name.code];
```

#### 3071. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104571` → after: `L104571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104571) · [Before (L104571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104571)

```diff
-       function EbU(UU, pU) {
+       function IJC(CC, FC) {
```

#### 3072. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104577-L104578` → after: `L104577-L104578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104577-L104578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104577-L104578) · [Before (L104577-L104578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104577-L104578)

```diff
-         const XU = jIU.ChangeTracker.with(UU, (pU => pU.filterJSDocTags(UU.sourceFile, EU, (UU => UU !== cU))));
-         return bhU(UbU, XU, [eH.Delete_unused_param_tag_0, aU.getText(UU.sourceFile)], UbU, eH.Delete_all_unused_param_tags)
+         const cC = mbC.ChangeTracker.with(CC, (FC => FC.filterJSDocTags(CC.sourceFile, IC, (CC => CC !== wC))));
+         return JGC(CJC, cC, [By.Delete_unused_param_tag_0, zC.getText(CC.sourceFile)], CJC, By.Delete_all_unused_param_tags)
```

#### 3073. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104581` → after: `L104581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104581) · [Before (L104581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104581)

```diff
-       function cbU(UU, pU) {
+       function wJC(CC, FC) {
```

#### 3074. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104596-L104597` → after: `L104596-L104597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104596-L104597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104596-L104597) · [Before (L104596-L104597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104596-L104597)

```diff
-           AU = jIU.ChangeTracker.with(UU, (UU => UU.replaceJSDocComment(dU, EU, xU(HU, (UU => UU === XU ? DU : UU)))));
-         return VhU(pbU, AU, [eH.Rename_param_tag_name_0_to_1, aU.getText(dU), hU])
+           nC = mbC.ChangeTracker.with(CC, (CC => CC.replaceJSDocComment(gC, IC, ZC(yC, (CC => CC === cC ? vC : CC)))));
+         return tGC(FJC, nC, [By.Rename_param_tag_name_0_to_1, zC.getText(gC), GC])
```

#### 3075. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104600` → after: `L104600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104600) · [Before (L104600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104600)

```diff
-       function XbU(UU, pU) {
+       function cJC(CC, FC) {
```

#### 3076. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104614-L104616` → after: `L104614-L104616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104614-L104616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104614-L104616) · [Before (L104614-L104616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104614-L104616)

```diff
-       ThU({
-         fixIds: [UbU, pbU],
-         errorCodes: abU,
+       SGC({
+         fixIds: [CJC, FJC],
+         errorCodes: zJC,
```

#### 3077. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104621-L104622` → after: `L104621-L104622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104621-L104622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104621-L104622) · [Before (L104621-L104622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104621-L104622)

```diff
-           } = UU, EU = [], cU = XbU(pU, aU.start);
-           if (cU) return hp(EU, EbU(UU, cU)), hp(EU, cbU(UU, cU)), EU
+           } = CC, IC = [], wC = cJC(FC, zC.start);
+           if (wC) return GF(IC, IJC(CC, wC)), GF(IC, wJC(CC, wC)), IC
```

#### 3078. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104626-L104627` → after: `L104626-L104627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104626-L104627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104626-L104627) · [Before (L104626-L104627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104626-L104627)

```diff
-           return RhU(jIU.ChangeTracker.with(UU, (aU => {
-             IhU(UU, abU, (UU => {
+           return HGC(mbC.ChangeTracker.with(CC, (zC => {
+             bGC(CC, zJC, (CC => {
```

#### 3079. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104632` → after: `L104632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104632) · [Before (L104632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104632)

```diff
-               const cU = XbU(aU, EU);
+               const wC = cJC(zC, IC);
```

#### 3080. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104635` → after: `L104635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104635) · [Before (L104635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104635)

```diff
-               if (UU.fixId === UbU) {
+               if (CC.fixId === CJC) {
```

#### 3081. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104643` → after: `L104643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104643) · [Before (L104643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104643)

```diff
-       var dbU = "fixUnreferenceableDecoratorMetadata";
+       var gJC = "fixUnreferenceableDecoratorMetadata";
```

#### 3082. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104645` → after: `L104645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104645) · [Before (L104645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104645)

```diff
-       function HbU(UU, pU, aU) {
+       function yJC(CC, FC, zC) {
```

#### 3083. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104652` → after: `L104652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104652) · [Before (L104652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104652)

```diff
-       function sbU(UU, pU, aU, EU) {
+       function kJC(CC, FC, zC, IC) {
```

#### 3084. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104654` → after: `L104654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104654) · [Before (L104654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104654)

```diff
-         const cU = 274 === aU.kind ? aU : aU.parent.parent;
+         const wC = 274 === zC.kind ? zC : zC.parent.parent;
```

#### 3085. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104662-L104663` → after: `L104662-L104663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104662-L104663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104662-L104663) · [Before (L104662-L104663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104662-L104663)

```diff
-       function hbU(UU, pU, aU, EU) {
-         ZaU.doChangeNamedToNamespaceOrDefault(pU, EU, UU, aU.parent)
+       function GJC(CC, FC, zC, IC) {
+         xzC.doChangeNamedToNamespaceOrDefault(FC, IC, CC, zC.parent)
```

#### 3086. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104665` → after: `L104665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104665) · [Before (L104665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104665)

```diff
-       ThU({
+       SGC({
```

#### 3087. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104668` → after: `L104668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104668) · [Before (L104668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104668)

```diff
-           const pU = HbU(UU.sourceFile, UU.program, UU.span.start);
+           const FC = yJC(CC.sourceFile, CC.program, CC.span.start);
```

#### 3088. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104670-L104671` → after: `L104670-L104671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104670-L104671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104670-L104671) · [Before (L104670-L104671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104670-L104671)

```diff
-           const aU = jIU.ChangeTracker.with(UU, (aU => 277 === pU.kind && hbU(aU, UU.sourceFile, pU, UU.program))),
-             EU = jIU.ChangeTracker.with(UU, (aU => sbU(aU, UU.sourceFile, pU, UU.program)));
+           const zC = mbC.ChangeTracker.with(CC, (zC => 277 === FC.kind && GJC(zC, CC.sourceFile, FC, CC.program))),
+             IC = mbC.ChangeTracker.with(CC, (zC => kJC(zC, CC.sourceFile, FC, CC.program)));
```

#### 3089. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104673` → after: `L104673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104673) · [Before (L104673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104673)

```diff
-           return aU.length && (cU = hp(cU, VhU(dbU, aU, eH.Convert_named_imports_to_namespace_import))), EU.length && (cU = hp(cU, VhU(dbU, EU, eH.Use_import_type))), cU
+           return zC.length && (wC = GF(wC, tGC(gJC, zC, By.Convert_named_imports_to_namespace_import))), IC.length && (wC = GF(wC, tGC(gJC, IC, By.Use_import_type))), wC
```

#### 3090. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104675` → after: `L104675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104675) · [Before (L104675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104675)

```diff
-         fixIds: [dbU]
+         fixIds: [gJC]
```

#### 3091. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104677-L104684` → after: `L104677-L104684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104677-L104684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104677-L104684) · [Before (L104677-L104684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104677-L104684)

```diff
-       var DbU = "unusedIdentifier",
-         vbU = "unusedIdentifier_prefix",
-         AbU = "unusedIdentifier_delete",
-         nbU = "unusedIdentifier_deleteImports",
-         MbU = "unusedIdentifier_infer",
-         KbU = [eH._0_is_declared_but_its_value_is_never_read.code, eH._0_is_declared_but_never_used.code, eH.Property_0_is_declared_but_its_value_is_never_read.code, eH.All_imports_in_import_declaration_are_unused.code, eH.All_destructured_elements_are_unused.code, eH.All_variabl … [truncated]
- 
-       function VbU(UU, pU, aU) {
+       var vJC = "unusedIdentifier",
+         pJC = "unusedIdentifier_prefix",
+         nJC = "unusedIdentifier_delete",
+         MJC = "unusedIdentifier_deleteImports",
+         NJC = "unusedIdentifier_infer",
+         iJC = [By._0_is_declared_but_its_value_is_never_read.code, By._0_is_declared_but_never_used.code, By.Property_0_is_declared_but_its_value_is_never_read.code, By.All_imports_in_import_declaration_are_unused.code, By.All_destructured_elements_are_unused.code, By.All_variabl … [truncated]
+ 
+       function tJC(CC, FC, zC) {
```

#### 3092. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104688-L104689` → after: `L104688-L104689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104688-L104689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104688-L104689) · [Before (L104688-L104689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104688-L104689)

```diff
-       function bbU(UU, pU) {
-         return bhU(DbU, UU, pU, AbU, eH.Delete_all_unused_declarations)
+       function JJC(CC, FC) {
+         return JGC(vJC, CC, FC, nJC, By.Delete_all_unused_declarations)
```

#### 3093. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104692` → after: `L104692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104692) · [Before (L104692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104692)

```diff
-       function CbU(UU, pU, aU) {
+       function fJC(CC, FC, zC) {
```

#### 3094. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104696` → after: `L104696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104696) · [Before (L104696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104696)

```diff
-       function rbU(UU) {
+       function UJC(CC) {
```

#### 3095. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104700` → after: `L104700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104700) · [Before (L104700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104700)

```diff
-       function TbU(UU) {
+       function SJC(CC) {
```

#### 3096. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104704` → after: `L104704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104704) · [Before (L104704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104704)

```diff
-       function fbU(UU, pU) {
+       function PJC(CC, FC) {
```

#### 3097. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104708` → after: `L104708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104708) · [Before (L104708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104708)

```diff
-       function WbU(UU, pU, aU) {
+       function WJC(CC, FC, zC) {
```

#### 3098. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104712` → after: `L104712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104712) · [Before (L104712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104712)

```diff
-       function qbU(UU, pU, aU) {
+       function VJC(CC, FC, zC) {
```

#### 3099. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104716` → after: `L104716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104716) · [Before (L104716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104716)

```diff
-       function lbU(UU, pU, aU, EU) {
+       function aJC(CC, FC, zC, IC) {
```

#### 3100. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104733-L104735` → after: `L104733-L104735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104733-L104735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104733-L104735) · [Before (L104733-L104735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104733-L104735)

```diff
-       function RbU(UU, pU, aU, EU) {
-         pU !== eH.Property_0_is_declared_but_its_value_is_never_read.code && (140 === EU.kind && (EU = va(EU.parent, CB).typeParameter.name), Rz(EU) && FbU(EU) && (UU.replaceNode(aU, EU, IZ.createIdentifier(`_${EU.text}`)), tz(EU.parent) && bD(EU.parent).forEach((pU => {
-           Rz(pU.name) && UU.replaceNode(aU, pU.name, IZ.createIdentifier(`_${pU.name.text}`))
+       function HJC(CC, FC, zC, IC) {
+         FC !== By.Property_0_is_declared_but_its_value_is_never_read.code && (140 === IC.kind && (IC = vz(IC.parent, fQ).typeParameter.name), HE(IC) && RJC(IC) && (CC.replaceNode(zC, IC, bx.createIdentifier(`_${IC.text}`)), lE(IC.parent) && Mv(IC.parent).forEach((FC => {
+           HE(FC.name) && CC.replaceNode(zC, FC.name, bx.createIdentifier(`_${FC.name.text}`))
```

#### 3101. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104739` → after: `L104739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104739) · [Before (L104739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104739)

```diff
-       function FbU(UU) {
+       function RJC(CC) {
```

#### 3102. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104754-L104755` → after: `L104754-L104755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104754-L104755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104754-L104755) · [Before (L104754-L104755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104754-L104755)

```diff
-       function PbU(UU, pU, aU, EU, cU, XU, dU, HU) {
-         IbU(pU, aU, UU, EU, cU, XU, dU, HU), Rz(pU) && clU.Core.eachSymbolReferenceInFile(pU, EU, UU, (pU => {
+       function OJC(CC, FC, zC, IC, wC, cC, gC, yC) {
+         bJC(FC, zC, CC, IC, wC, cC, gC, yC), HE(FC) && caC.Core.eachSymbolReferenceInFile(FC, IC, CC, (FC => {
```

#### 3103. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104761` → after: `L104761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104761) · [Before (L104761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104761)

```diff
-       function IbU(UU, pU, aU, EU, cU, XU, dU, HU) {
+       function bJC(CC, FC, zC, IC, wC, cC, gC, yC) {
```

#### 3104. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104765-L104767` → after: `L104765-L104767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104765-L104767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104765-L104767) · [Before (L104765-L104767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104765-L104767)

```diff
-         if (tz(sU)) ZbU(pU, aU, sU, EU, cU, XU, dU, HU);
-         else if (!(HU && Rz(UU) && clU.Core.isSymbolReferencedInFile(UU, EU, aU))) {
-           const EU = yu(sU) ? UU : ez(sU) ? sU.parent : sU;
+         if (lE(kC)) xJC(FC, zC, kC, IC, wC, cC, gC, yC);
+         else if (!(yC && HE(CC) && caC.Core.isSymbolReferencedInFile(CC, IC, zC))) {
+           const IC = sD(kC) ? CC : mE(kC) ? kC.parent : kC;
```

#### 3105. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104772-L104774` → after: `L104772-L104774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104772-L104774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104772-L104774) · [Before (L104772-L104774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104772-L104774)

```diff
-       function ZbU(UU, pU, aU, EU, cU, XU, dU) {
-         if (zbU(EU, pU, aU, cU, XU, dU, arguments.length > 7 && void 0 !== arguments[7] && arguments[7]))
-           if (aU.modifiers && aU.modifiers.length > 0 && (!Rz(aU.name) || clU.Core.isSymbolReferencedInFile(aU.name, EU, pU)))
+       function xJC(CC, FC, zC, IC, wC, cC, gC) {
+         if (EJC(IC, FC, zC, wC, cC, gC, arguments.length > 7 && void 0 !== arguments[7] && arguments[7]))
+           if (zC.modifiers && zC.modifiers.length > 0 && (!HE(zC.name) || caC.Core.isSymbolReferencedInFile(zC.name, IC, FC)))
```

#### 3106. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104776` → after: `L104776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104776) · [Before (L104776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104776)

```diff
-           else !aU.initializer && xbU(aU, EU, cU) && UU.delete(pU, aU)
+           else !zC.initializer && ZJC(zC, IC, wC) && CC.delete(FC, zC)
```

#### 3107. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104779` → after: `L104779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104779) · [Before (L104779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104779)

```diff
-       function xbU(UU, pU, aU) {
+       function ZJC(CC, FC, zC) {
```

#### 3108. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104781` → after: `L104781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104781) · [Before (L104781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104781)

```diff
-         return !clU.Core.someSignatureUsage(UU.parent, aU, pU, ((UU, pU) => !pU || pU.arguments.length > EU))
+         return !caC.Core.someSignatureUsage(CC.parent, zC, FC, ((CC, FC) => !FC || FC.arguments.length > IC))
```

#### 3109. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104784` → after: `L104784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104784) · [Before (L104784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104784)

```diff
-       function zbU(UU, pU, aU, EU, cU, XU, dU) {
+       function EJC(CC, FC, zC, IC, wC, cC, gC) {
```

#### 3110. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104793` → after: `L104793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104793) · [Before (L104793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104793)

```diff
-               DU = clU.Core.getReferencedSymbolsForNode(HU.pos, hU, cU, EU, XU);
+               vC = caC.Core.getReferencedSymbolsForNode(yC.pos, GC, wC, IC, cC);
```

#### 3111. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104797` → after: `L104797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104797) · [Before (L104797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104797)

```diff
-                   if (pU.kind === clU.EntryKind.Node) {
+                   if (FC.kind === caC.EntryKind.Node) {
```

#### 3112. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104804` → after: `L104804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104804) · [Before (L104804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104804)

```diff
-             return !HU.name || !BbU(UU, pU, HU.name) || ubU(HU, aU, dU);
+             return !yC.name || !QJC(CC, FC, yC.name) || DJC(yC, zC, gC);
```

#### 3113. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104807` → after: `L104807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104807) · [Before (L104807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104807)

```diff
-             return ubU(HU, aU, dU);
+             return DJC(yC, zC, gC);
```

#### 3114. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104817-L104818` → after: `L104817-L104818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104817-L104818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104817-L104818) · [Before (L104817-L104818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104817-L104818)

```diff
-       function BbU(UU, pU, aU) {
-         return !!clU.Core.eachSymbolReferenceInFile(aU, UU, pU, (UU => Rz(UU) && NB(UU.parent) && UU.parent.arguments.includes(UU)))
+       function QJC(CC, FC, zC) {
+         return !!caC.Core.eachSymbolReferenceInFile(zC, CC, FC, (CC => HE(CC) && qQ(CC.parent) && CC.parent.arguments.includes(CC)))
```

#### 3115. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104821` → after: `L104821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104821) · [Before (L104821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104821)

```diff
-       function ubU(UU, pU, aU) {
+       function DJC(CC, FC, zC) {
```

#### 3116. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104827` → after: `L104827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104827) · [Before (L104827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104827)

```diff
-       function YbU(UU, pU, aU) {
+       function uJC(CC, FC, zC) {
```

#### 3117. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104832-L104833` → after: `L104832-L104833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104832-L104833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104832-L104833) · [Before (L104832-L104833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104832-L104833)

```diff
-       ThU({
-         errorCodes: KbU,
+       SGC({
+         errorCodes: iJC,
```

#### 3118. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104841` → after: `L104841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104841) · [Before (L104841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104841)

```diff
-           if (VN(HU)) return [bbU(jIU.ChangeTracker.with(UU, (UU => UU.delete(aU, HU))), eH.Remove_template_tag)];
+           if (tq(yC)) return [JJC(mbC.ChangeTracker.with(CC, (CC => CC.delete(zC, yC))), By.Remove_template_tag)];
```

#### 3119. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104843` → after: `L104843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104843) · [Before (L104843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104843)

```diff
-             return [bbU(jIU.ChangeTracker.with(UU, (UU => CbU(UU, aU, HU))), eH.Remove_type_parameters)]
+             return [JJC(mbC.ChangeTracker.with(CC, (CC => fJC(CC, zC, yC))), By.Remove_type_parameters)]
```

#### 3120. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104845` → after: `L104845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104845) · [Before (L104845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104845)

```diff
-           const sU = TbU(HU);
+           const kC = SJC(yC);
```

#### 3121. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104847-L104848` → after: `L104847-L104848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104847-L104848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104847-L104848) · [Before (L104847-L104848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104847-L104848)

```diff
-             const pU = jIU.ChangeTracker.with(UU, (UU => UU.delete(aU, sU)));
-             return [bhU(DbU, pU, [eH.Remove_import_from_0, hl(sU)], nbU, eH.Delete_all_unused_imports)]
+             const FC = mbC.ChangeTracker.with(CC, (CC => CC.delete(zC, kC)));
+             return [JGC(vJC, FC, [By.Remove_import_from_0, Ga(kC)], MJC, By.Delete_all_unused_imports)]
```

#### 3122. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104850-L104852` → after: `L104850-L104852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104850-L104852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104850-L104852) · [Before (L104850-L104852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104850-L104852)

```diff
-           if (rbU(HU)) {
-             const pU = jIU.ChangeTracker.with(UU, (UU => PbU(aU, HU, UU, XU, dU, EU, cU, !1)));
-             if (pU.length) return [bhU(DbU, pU, [eH.Remove_unused_declaration_for_Colon_0, HU.getText(aU)], nbU, eH.Delete_all_unused_imports)]
+           if (UJC(yC)) {
+             const FC = mbC.ChangeTracker.with(CC, (CC => OJC(zC, yC, CC, cC, gC, IC, wC, !1)));
+             if (FC.length) return [JGC(vJC, FC, [By.Remove_unused_declaration_for_Colon_0, yC.getText(zC)], MJC, By.Delete_all_unused_imports)]
```

#### 3123. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104858` → after: `L104858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104858) · [Before (L104858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104858)

```diff
-               return [bbU(jIU.ChangeTracker.with(UU, (UU => qbU(UU, aU, HU.parent))), EU)]
+               return [JJC(mbC.ChangeTracker.with(CC, (CC => VJC(CC, zC, yC.parent))), IC)]
```

#### 3124. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104860` → after: `L104860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104860) · [Before (L104860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104860)

```diff
-             return [bbU(jIU.ChangeTracker.with(UU, (pU => lbU(UU, pU, aU, HU.parent))), eH.Remove_unused_destructuring_declaration)]
+             return [JJC(mbC.ChangeTracker.with(CC, (FC => aJC(CC, FC, zC, yC.parent))), By.Remove_unused_destructuring_declaration)]
```

#### 3125. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104862-L104863` → after: `L104862-L104863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104862-L104863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104862-L104863) · [Before (L104862-L104863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104862-L104863)

```diff
-           if (fbU(aU, HU)) return [bbU(jIU.ChangeTracker.with(UU, (UU => WbU(UU, aU, HU.parent))), eH.Remove_variable_statement)];
-           if (Rz(HU) && Yu(HU.parent)) return [bbU(jIU.ChangeTracker.with(UU, (UU => YbU(UU, aU, HU.parent))), [eH.Remove_unused_declaration_for_Colon_0, HU.getText(aU)])];
+           if (PJC(zC, yC)) return [JJC(mbC.ChangeTracker.with(CC, (CC => WJC(CC, zC, yC.parent))), By.Remove_variable_statement)];
+           if (HE(yC) && uD(yC.parent)) return [JJC(mbC.ChangeTracker.with(CC, (CC => uJC(CC, zC, yC.parent))), [By.Remove_unused_declaration_for_Colon_0, yC.getText(zC)])];
```

#### 3126. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104866` → after: `L104866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104866) · [Before (L104866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104866)

```diff
-             const pU = jIU.ChangeTracker.with(UU, (UU => VbU(UU, aU, HU))),
+             const FC = mbC.ChangeTracker.with(CC, (CC => tJC(CC, zC, yC))),
```

#### 3127. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104868` → after: `L104868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104868) · [Before (L104868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104868)

```diff
-             hU.push(bhU(DbU, pU, [eH.Replace_infer_0_with_unknown, EU], MbU, eH.Replace_all_unused_infer_with_unknown))
+             GC.push(JGC(vJC, FC, [By.Replace_infer_0_with_unknown, IC], NJC, By.Replace_all_unused_infer_with_unknown))
```

#### 3128. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104870` → after: `L104870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104870) · [Before (L104870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104870)

```diff
-             const pU = jIU.ChangeTracker.with(UU, (UU => PbU(aU, HU, UU, XU, dU, EU, cU, !1)));
+             const FC = mbC.ChangeTracker.with(CC, (CC => OJC(zC, yC, CC, cC, gC, IC, wC, !1)));
```

#### 3129. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104873` → after: `L104873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104873) · [Before (L104873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104873)

```diff
-               hU.push(bbU(pU, [eH.Remove_unused_declaration_for_Colon_0, UU.getText(aU)]))
+               GC.push(JJC(FC, [By.Remove_unused_declaration_for_Colon_0, CC.getText(zC)]))
```

#### 3130. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104876-L104877` → after: `L104876-L104877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104876-L104877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104876-L104877) · [Before (L104876-L104877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104876-L104877)

```diff
-           const DU = jIU.ChangeTracker.with(UU, (UU => RbU(UU, pU, aU, HU)));
-           return DU.length && hU.push(bhU(DbU, DU, [eH.Prefix_0_with_an_underscore, HU.getText(aU)], vbU, eH.Prefix_all_unused_declarations_with_where_possible)), hU
+           const vC = mbC.ChangeTracker.with(CC, (CC => HJC(CC, FC, zC, yC)));
+           return vC.length && GC.push(JGC(vJC, vC, [By.Prefix_0_with_an_underscore, yC.getText(zC)], pJC, By.Prefix_all_unused_declarations_with_where_possible)), GC
```

#### 3131. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104879` → after: `L104879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104879) · [Before (L104879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104879)

```diff
-         fixIds: [vbU, AbU, nbU, MbU],
+         fixIds: [pJC, nJC, MJC, NJC],
```

#### 3132. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104886` → after: `L104886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104886) · [Before (L104886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104886)

```diff
-           return PhU(UU, KbU, ((dU, HU) => {
+           return OGC(CC, iJC, ((gC, yC) => {
```

#### 3133. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104889-L104890` → after: `L104889-L104890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104889-L104890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104889-L104890) · [Before (L104889-L104890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104889-L104890)

```diff
-               case vbU:
-                 RbU(dU, HU.code, pU, sU);
+               case pJC:
+                 HJC(gC, yC.code, FC, kC);
```

#### 3134. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104892-L104894` → after: `L104892-L104894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104892-L104894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104892-L104894) · [Before (L104892-L104894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104892-L104894)

```diff
-               case nbU: {
-                 const UU = TbU(sU);
-                 UU ? dU.delete(pU, UU) : rbU(sU) && PbU(pU, sU, dU, cU, XU, aU, EU, !0);
+               case MJC: {
+                 const CC = SJC(kC);
+                 CC ? gC.delete(FC, CC) : UJC(kC) && OJC(FC, kC, gC, wC, cC, zC, IC, !0);
```

#### 3135. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104897-L104898` → after: `L104897-L104898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104897-L104898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104897-L104898) · [Before (L104897-L104898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104897-L104898)

```diff
-               case AbU:
-                 if (140 === sU.kind || rbU(sU)) break;
+               case nJC:
+                 if (140 === kC.kind || UJC(kC)) break;
```

#### 3136. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104900` → after: `L104900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104900) · [Before (L104900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104900)

```diff
-                 else if (30 === sU.kind) CbU(dU, pU, sU);
+                 else if (30 === kC.kind) fJC(gC, FC, kC);
```

#### 3137. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104903` → after: `L104903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104903) · [Before (L104903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104903)

```diff
-                   tz(sU.parent.parent) && !xbU(sU.parent.parent, cU, XU) || dU.delete(pU, sU.parent.parent)
+                   lE(kC.parent.parent) && !ZJC(kC.parent.parent, wC, cC) || gC.delete(FC, kC.parent.parent)
```

#### 3138. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104906` → after: `L104906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104906) · [Before (L104906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104906)

```diff
-                   fbU(pU, sU) ? WbU(dU, pU, sU.parent) : Rz(sU) && Yu(sU.parent) ? YbU(dU, pU, sU.parent) : PbU(pU, sU, dU, cU, XU, aU, EU, !0)
+                   PJC(FC, kC) ? WJC(gC, FC, kC.parent) : HE(kC) && uD(kC.parent) ? uJC(gC, FC, kC.parent) : OJC(FC, kC, gC, wC, cC, zC, IC, !0)
```

#### 3139. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104909-L104910` → after: `L104909-L104910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104909-L104910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104909-L104910) · [Before (L104909-L104910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104909-L104910)

```diff
-               case MbU:
-                 140 === sU.kind && VbU(dU, pU, sU);
+               case NJC:
+                 140 === kC.kind && tJC(gC, FC, kC);
```

#### 3140. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104918-L104919` → after: `L104918-L104919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104918-L104919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104918-L104919) · [Before (L104918-L104919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104918-L104919)

```diff
-       var NbU = "fixUnreachableCode",
-         LbU = [eH.Unreachable_code_detected.code];
+       var qJC = "fixUnreachableCode",
+         dJC = [By.Unreachable_code_detected.code];
```

#### 3141. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104921` → after: `L104921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104921) · [Before (L104921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104921)

```diff
-       function GbU(UU, pU, aU, EU, cU) {
+       function hJC(CC, FC, zC, IC, wC) {
```

#### 3142. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104947` → after: `L104947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104947) · [Before (L104947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104947)

```diff
-             XU = WE.checkDefined(SbU(hP(dU.parent.statements, dU), (UU => UU.pos < cU)), "Some statement should be last");
+             cC = PI.checkDefined(TJC(GO(gC.parent.statements, gC), (CC => CC.pos < wC)), "Some statement should be last");
```

#### 3143. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104952` → after: `L104952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104952) · [Before (L104952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104952)

```diff
-       function SbU(UU, pU) {
+       function TJC(CC, FC) {
```

#### 3144. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104960-L104961` → after: `L104960-L104961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104960-L104961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104960-L104961) · [Before (L104960-L104961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104960-L104961)

```diff
-       ThU({
-         errorCodes: LbU,
+       SGC({
+         errorCodes: dJC,
```

#### 3145. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104964-L104965` → after: `L104964-L104965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104964-L104965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104964-L104965) · [Before (L104964-L104965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104964-L104965)

```diff
-           const pU = jIU.ChangeTracker.with(UU, (pU => GbU(pU, UU.sourceFile, UU.span.start, UU.span.length, UU.errorCode)));
-           return [bhU(NbU, pU, eH.Remove_unreachable_code, NbU, eH.Remove_all_unreachable_code)]
+           const FC = mbC.ChangeTracker.with(CC, (FC => hJC(FC, CC.sourceFile, CC.span.start, CC.span.length, CC.errorCode)));
+           return [JGC(qJC, FC, By.Remove_unreachable_code, qJC, By.Remove_all_unreachable_code)]
```

#### 3146. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104967-L104968` → after: `L104967-L104968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104967-L104968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104967-L104968) · [Before (L104967-L104968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104967-L104968)

```diff
-         fixIds: [NbU],
-         getAllCodeActions: UU => PhU(UU, LbU, ((UU, pU) => GbU(UU, pU.file, pU.start, pU.length, pU.code)))
+         fixIds: [qJC],
+         getAllCodeActions: CC => OGC(CC, dJC, ((CC, FC) => hJC(CC, FC.file, FC.start, FC.length, FC.code)))
```

#### 3147. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104970-L104971` → after: `L104970-L104971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104970-L104971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104970-L104971) · [Before (L104970-L104971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104970-L104971)

```diff
-       var ibU = "fixUnusedLabel",
-         jbU = [eH.Unused_label.code];
+       var BJC = "fixUnusedLabel",
+         XJC = [By.Unused_label.code];
```

#### 3148. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104973` → after: `L104973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104973) · [Before (L104973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104973)

```diff
-       function ebU(UU, pU, aU) {
+       function mJC(CC, FC, zC) {
```

#### 3149. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104978` → after: `L104978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104978) · [Before (L104978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104978)

```diff
-           HU = uq(XU, dU, pU) ? dU : zs(pU.text, h0(cU, 59, pU).end, !0);
+           yC = DV(cC, gC, FC) ? gC : xk(FC.text, G1(wC, 59, FC).end, !0);
```

#### 3150. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104984-L104985` → after: `L104984-L104985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104984-L104985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104984-L104985) · [Before (L104984-L104985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104984-L104985)

```diff
-       ThU({
-         errorCodes: jbU,
+       SGC({
+         errorCodes: XJC,
```

#### 3151. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104987-L104988` → after: `L104987-L104988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104987-L104988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104987-L104988) · [Before (L104987-L104988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104987-L104988)

```diff
-           const pU = jIU.ChangeTracker.with(UU, (pU => ebU(pU, UU.sourceFile, UU.span.start)));
-           return [bhU(ibU, pU, eH.Remove_unused_label, ibU, eH.Remove_all_unused_labels)]
+           const FC = mbC.ChangeTracker.with(CC, (FC => mJC(FC, CC.sourceFile, CC.span.start)));
+           return [JGC(BJC, FC, By.Remove_unused_label, BJC, By.Remove_all_unused_labels)]
```

#### 3152. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104990-L104991` → after: `L104990-L104991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104990-L104991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104990-L104991) · [Before (L104990-L104991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104990-L104991)

```diff
-         fixIds: [ibU],
-         getAllCodeActions: UU => PhU(UU, jbU, ((UU, pU) => ebU(UU, pU.file, pU.start)))
+         fixIds: [BJC],
+         getAllCodeActions: CC => OGC(CC, XJC, ((CC, FC) => mJC(CC, FC.file, FC.start)))
```

#### 3153. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104993-L104995` → after: `L104993-L104995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104993-L104995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104993-L104995) · [Before (L104993-L104995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104993-L104995)

```diff
-       var QbU = "fixJSDocTypes_plain",
-         tbU = "fixJSDocTypes_nullable",
-         JbU = [eH.JSDoc_types_can_only_be_used_inside_documentation_comments.code, eH._0_at_the_end_of_a_type_is_not_valid_TypeScript_syntax_Did_you_mean_to_write_1.code, eH._0_at_the_start_of_a_type_is_not_valid_TypeScript_syntax_Did_you_mean_to_write_1.code];
+       var LJC = "fixJSDocTypes_plain",
+         lJC = "fixJSDocTypes_nullable",
+         eJC = [By.JSDoc_types_can_only_be_used_inside_documentation_comments.code, By._0_at_the_end_of_a_type_is_not_valid_TypeScript_syntax_Did_you_mean_to_write_1.code, By._0_at_the_start_of_a_type_is_not_valid_TypeScript_syntax_Did_you_mean_to_write_1.code];
```

#### 3154. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L104997` → after: `L104997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R104997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L104997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L104997) · [Before (L104997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L104997)

```diff
-       function ybU(UU, pU, aU, EU, cU) {
+       function sJC(CC, FC, zC, IC, wC) {
```

#### 3155. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105001-L105002` → after: `L105001-L105002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105001-L105002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105001-L105002) · [Before (L105001-L105002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105001-L105002)

```diff
-       function kbU(UU, pU, aU) {
-         const EU = wh(P0(UU, pU), obU),
+       function jJC(CC, FC, zC) {
+         const IC = jG(O1(CC, FC), KJC),
```

#### 3156. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105006` → after: `L105006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105006) · [Before (L105006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105006)

```diff
-           type: gbU(aU, cU)
+           type: YJC(zC, wC)
```

#### 3157. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105010` → after: `L105010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105010) · [Before (L105010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105010)

```diff
-       function obU(UU) {
+       function KJC(CC) {
```

#### 3158. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105034` → after: `L105034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105034) · [Before (L105034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105034)

```diff
-       function gbU(UU, pU) {
+       function YJC(CC, FC) {
```

#### 3159. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105037` → after: `L105037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105037) · [Before (L105037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105037)

```diff
-           return aU === UU.getNeverType() || aU === UU.getVoidType() ? aU : UU.getUnionType(hp([aU, UU.getUndefinedType()], pU.postfix ? void 0 : UU.getNullType()))
+           return zC === CC.getNeverType() || zC === CC.getVoidType() ? zC : CC.getUnionType(GF([zC, CC.getUndefinedType()], FC.postfix ? void 0 : CC.getNullType()))
```

#### 3160. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105041-L105042` → after: `L105041-L105042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105041-L105042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105041-L105042) · [Before (L105041-L105042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105041-L105042)

```diff
-       ThU({
-         errorCodes: JbU,
+       SGC({
+         errorCodes: eJC,
```

#### 3161. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105046` → after: `L105046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105046) · [Before (L105046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105046)

```diff
-           } = UU, aU = UU.program.getTypeChecker(), EU = kbU(pU, UU.span.start, aU);
+           } = CC, zC = CC.program.getTypeChecker(), IC = jJC(FC, CC.span.start, zC);
```

#### 3162. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105051-L105052` → after: `L105051-L105052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105051-L105052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105051-L105052) · [Before (L105051-L105052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105051-L105052)

```diff
-           } = EU, dU = cU.getText(pU), HU = [sU(XU, QbU, eH.Change_all_jsdoc_style_types_to_TypeScript)];
-           return 315 === cU.kind && HU.push(sU(XU, tbU, eH.Change_all_jsdoc_style_types_to_TypeScript_and_add_undefined_to_nullable_types)), HU;
+           } = IC, gC = wC.getText(FC), yC = [kC(cC, LJC, By.Change_all_jsdoc_style_types_to_TypeScript)];
+           return 315 === wC.kind && yC.push(kC(cC, lJC, By.Change_all_jsdoc_style_types_to_TypeScript_and_add_undefined_to_nullable_types)), yC;
```

#### 3163. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105055` → after: `L105055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105055) · [Before (L105055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105055)

```diff
-             return bhU("jdocTypes", jIU.ChangeTracker.with(UU, (UU => ybU(UU, pU, cU, EU, aU))), [eH.Change_0_to_1, dU, aU.typeToString(EU)], XU, HU)
+             return JGC("jdocTypes", mbC.ChangeTracker.with(CC, (CC => sJC(CC, FC, wC, IC, zC))), [By.Change_0_to_1, gC, zC.typeToString(IC)], cC, yC)
```

#### 3164. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105058` → after: `L105058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105058) · [Before (L105058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105058)

```diff
-         fixIds: [QbU, tbU],
+         fixIds: [LJC, lJC],
```

#### 3165. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105065-L105066` → after: `L105065-L105066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105065-L105066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105065-L105066) · [Before (L105065-L105066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105065-L105066)

```diff
-           return PhU(UU, JbU, ((UU, aU) => {
-             const XU = kbU(aU.file, aU.start, cU);
+           return OGC(CC, eJC, ((CC, zC) => {
+             const cC = jJC(zC.file, zC.start, wC);
```

#### 3166. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105071-L105072` → after: `L105071-L105072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105071-L105072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105071-L105072) · [Before (L105071-L105072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105071-L105072)

```diff
-             } = XU, sU = 315 === dU.kind && pU === tbU ? cU.getNullableType(HU, 32768) : HU;
-             ybU(UU, EU, dU, sU, cU)
+             } = cC, kC = 315 === gC.kind && FC === lJC ? wC.getNullableType(yC, 32768) : yC;
+             sJC(CC, IC, gC, kC, wC)
```

#### 3167. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105076-L105077` → after: `L105076-L105077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105076-L105077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105076-L105077) · [Before (L105076-L105077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105076-L105077)

```diff
-       var mbU = "fixMissingCallParentheses",
-         wbU = [eH.This_condition_will_always_return_true_since_this_function_is_always_defined_Did_you_mean_to_call_it_instead.code];
+       var rJC = "fixMissingCallParentheses",
+         AJC = [By.This_condition_will_always_return_true_since_this_function_is_always_defined_Did_you_mean_to_call_it_instead.code];
```

#### 3168. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105079-L105080` → after: `L105079-L105080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105079-L105080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105079-L105080) · [Before (L105079-L105080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105079-L105080)

```diff
-       function ObU(UU, pU, aU) {
-         UU.replaceNodeWithText(pU, aU, `${aU.text}()`)
+       function oJC(CC, FC, zC) {
+         CC.replaceNodeWithText(FC, zC, `${zC.text}()`)
```

#### 3169. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105083` → after: `L105083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105083) · [Before (L105083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105083)

```diff
-       function UCU(UU, pU) {
+       function CfC(CC, FC) {
```

#### 3170. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105092-L105094` → after: `L105092-L105094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105092-L105094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105092-L105094) · [Before (L105092-L105094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105092-L105094)

```diff
-       ThU({
-         errorCodes: wbU,
-         fixIds: [mbU],
+       SGC({
+         errorCodes: AJC,
+         fixIds: [rJC],
```

#### 3171. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105099` → after: `L105099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105099) · [Before (L105099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105099)

```diff
-           } = UU, EU = UCU(pU, aU.start);
+           } = CC, IC = CfC(FC, zC.start);
```

#### 3172. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105101-L105102` → after: `L105101-L105102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105101-L105102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105101-L105102) · [Before (L105101-L105102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105101-L105102)

```diff
-           const cU = jIU.ChangeTracker.with(UU, (pU => ObU(pU, UU.sourceFile, EU)));
-           return [bhU(mbU, cU, eH.Add_missing_call_parentheses, mbU, eH.Add_all_missing_call_parentheses)]
+           const wC = mbC.ChangeTracker.with(CC, (FC => oJC(FC, CC.sourceFile, IC)));
+           return [JGC(rJC, wC, By.Add_missing_call_parentheses, rJC, By.Add_all_missing_call_parentheses)]
```

#### 3173. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105104-L105106` → after: `L105104-L105106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105104-L105106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105104-L105106) · [Before (L105104-L105106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105104-L105106)

```diff
-         getAllCodeActions: UU => PhU(UU, wbU, ((UU, pU) => {
-           const aU = UCU(pU.file, pU.start);
-           aU && ObU(UU, pU.file, aU)
+         getAllCodeActions: CC => OGC(CC, AJC, ((CC, FC) => {
+           const zC = CfC(FC.file, FC.start);
+           zC && oJC(CC, FC.file, zC)
```

#### 3174. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105109-L105114` → after: `L105109-L105114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105109-L105114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105109-L105114) · [Before (L105109-L105114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105109-L105114)

```diff
-       var pCU = "fixMissingTypeAnnotationOnExports",
-         aCU = "add-annotation",
-         ECU = "add-type-assertion",
-         cCU = [eH.Function_must_have_an_explicit_return_type_annotation_with_isolatedDeclarations.code, eH.Method_must_have_an_explicit_return_type_annotation_with_isolatedDeclarations.code, eH.At_least_one_accessor_must_have_an_explicit_type_annotation_with_isolatedDeclarations. … [truncated]
-         XCU = new Set([178, 175, 173, 263, 219, 220, 261, 170, 278, 264, 207, 208]),
-         dCU = 531469;
+       var FfC = "fixMissingTypeAnnotationOnExports",
+         zfC = "add-annotation",
+         IfC = "add-type-assertion",
+         wfC = [By.Function_must_have_an_explicit_return_type_annotation_with_isolatedDeclarations.code, By.Method_must_have_an_explicit_return_type_annotation_with_isolatedDeclarations.code, By.At_least_one_accessor_must_have_an_explicit_type_annotation_with_isolatedDeclarations. … [truncated]
+         cfC = new Set([178, 175, 173, 263, 219, 220, 261, 170, 278, 264, 207, 208]),
+         gfC = 531469;
```

#### 3175. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105116-L105118` → after: `L105116-L105118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105116-L105118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105116-L105118) · [Before (L105116-L105118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105116-L105118)

```diff
-       function HCU(UU, pU, aU, EU, cU) {
-         const XU = sCU(aU, EU, cU);
-         XU.result && XU.textChanges.length && pU.push(bhU(UU, XU.textChanges, XU.result, pCU, eH.Add_all_missing_type_annotations))
+       function yfC(CC, FC, zC, IC, wC) {
+         const cC = kfC(zC, IC, wC);
+         cC.result && cC.textChanges.length && FC.push(JGC(CC, cC.textChanges, cC.result, FfC, By.Add_all_missing_type_annotations))
```

#### 3176. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105121` → after: `L105121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105121) · [Before (L105121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105121)

```diff
-       function sCU(UU, pU, aU) {
+       function kfC(CC, FC, zC) {
```

#### 3177. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105126` → after: `L105126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105126) · [Before (L105126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105126)

```diff
-           cU = jIU.ChangeTracker.fromContext(UU),
+           wC = mbC.ChangeTracker.fromContext(CC),
```

#### 3178. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105131` → after: `L105131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105131) · [Before (L105131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105131)

```diff
-           hU = pnU(UU.sourceFile, UU.program, UU.preferences, UU.host),
+           GC = FMC(CC.sourceFile, CC.program, CC.preferences, CC.host),
```

#### 3179. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105143` → after: `L105143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105143) · [Before (L105143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105143)

```diff
-               const cU = (dU = aU, wh(dU, (UU => XCU.has(UU.kind) && (!IB(UU) && !ZB(UU) || Bu(UU.parent)))));
+               const wC = (gC = zC, jG(gC, (CC => cfC.has(CC.kind) && (!bQ(CC) && !xQ(CC) || QD(CC.parent)))));
```

#### 3180. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105184` → after: `L105184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105184) · [Before (L105184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105184)

```diff
-                 const UU = IZ.createUniqueName(fcU(aU, XU, HU, XU), 16);
+                 const CC = bx.createUniqueName(PwC(zC, cC, yC, cC), 16);
```

#### 3181. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105264` → after: `L105264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105264) · [Before (L105264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105264)

```diff
-               throw new Error(`Cannot find a fix for the given node ${UU.kind}`)
+               throw new Error(`Cannot find a fix for the given node ${CC.kind}`)
```

#### 3182. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105467` → after: `L105467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105467) · [Before (L105467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105467)

```diff
-           return 0 === AU.length ? EU : (VU(), cU.replaceNode(XU, UU, hU(AU)), {
+           return 0 === nC.length ? IC : (tC(), wC.replaceNode(cC, CC, GC(nC)), {
```

#### 3183. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105528` → after: `L105528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105528) · [Before (L105528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105528)

```diff
-           const EU = prU(HU, UU, pU, dCU | (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0), 1, {
+           const IC = FUC(yC, CC, FC, gfC | (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0), 1, {
```

#### 3184. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105536` → after: `L105536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105536) · [Before (L105536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105536)

```diff
-           const cU = OCU(EU, hU, sU);
+           const wC = ofC(IC, GC, kC);
```

#### 3185. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105542` → after: `L105542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105542) · [Before (L105542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105542)

```diff
-           const EU = arU(HU, hU, UU, pU, sU, dCU | (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0), 1, {
+           const IC = zUC(yC, GC, CC, FC, kC, gfC | (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0), 1, {
```

#### 3186. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L105571-L105573` → after: `L105571-L105573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R105571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L105571-L105573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/371.js#L105571-L105573) · [Before (L105571-L105573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/371.js#L105571-L105573)

```diff
-       ThU({
-         errorCodes: cCU,
-         fixIds: [pCU],
+       SGC({
+         errorCodes: wfC,
+         fixIds: [FfC],
```
