# Changed — Bundle Modifications Report (Part 031 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `31 / 123` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 030](part-030.md) · [Part 032 →](part-032.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 22. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L280` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L236) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L280)

```diff
-           return nt(tt) > gt ? `The pack's .wgsl files are over ${gt/1024} KB in total.` : null
+           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
```

#### 23. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L305-L308` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L261-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L261-L264) · [Before (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L305-L308)

```diff
-       if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
-       if (tt.length > Yt) return `A file path is over ${Yt} characters.`;
-       if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
-       return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
+       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
+       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
+       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
+       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
```

#### 24. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L341` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L297) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L341)

```diff
-           return (rt[Bt]?.numAnimStates ?? 0) > 1 && !Lt.has(kt) ? kt : tt
+           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L2)

```diff
- export const ids = [166, 167, 204];
+ export const ids = [166, 205];
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L4)

```diff
-   8330: (tt, rt, Bt) => {
+   10859: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L6-L163` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L6) · [Before (L6-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L6-L163)

```diff
-       b: () => kt.g,
-       f: () => St,
-       i: () => kt.l
-     });
-     var kt = Bt(8334);
-     const St = [!1, !0].flatMap((tt => ["terrain", "liquid", "model", "sky"].map((rt => ({
-       strict: tt,
-       program: rt
-     })))))
-   },
-   42281: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       ShaderPackPage: () => Ut,
-       harnessShaderPackMode: () => ft,
-       setHarnessUrlShaderPack: () => Wt,
-       shaderPackPage: () => it
- ... (142 more removed lines; see GitHub link above)
+       e: () => pZ,
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L166` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L9) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L166)

```diff
-     var kt = Bt(8334);
+     var aZ = QZ(8604);
```

#### 5. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L171` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L14) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L171)

```diff
-       return Nt ??= Promise.all([Bt.e(101), Bt.e(178)]).then((() => Bt(43893))).then((tt => {
+       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
```

#### 6. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L177` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L20) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L177)

```diff
-         return St ??= (0, kt.h)(Bt, Nt, rt), St
+         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
```

#### 7. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L186` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L29) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L186)

```diff
-   8334: (tt, rt, Bt) => {
+   8604: (ZZ, fZ, QZ) => {
```

#### 8. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L195-L197` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L36-L40) · [Before (L195-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L195-L197)

```diff
-       o: () => Dt,
-       p: () => dt,
-       q: () => nt
+       q: () => sZ,
+       s: () => GZ,
+       v: () => NZ,
+       y: () => gZ,
+       z: () => CZ
```

#### 9. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L216` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L59) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L216)

```diff
-         if ("string" !== typeof kt) return `${Bt} isn't text.`;
+         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
```

#### 10. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L225` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L68) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L225)

```diff
-           if (tt.length > Lt) return `The pack has more than ${Lt} .wgsl files.`;
+           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
```

#### 11. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L233` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L76) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L233)

```diff
-             if (rt.has(Bt)) return `The pack has two files at ${Bt}.`;
+             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
```

#### 12. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L236` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L79) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L236)

```diff
-           return nt(tt) > gt ? `The pack's .wgsl files are over ${gt/1024} KB in total.` : null
+           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
```

#### 13. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L261-L264` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L104-L107) · [Before (L261-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L261-L264)

```diff
-       if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
-       if (tt.length > Yt) return `A file path is over ${Yt} characters.`;
-       if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
-       return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
+       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
+       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
+       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
+       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
```

#### 14. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L297` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/166.js#L140) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/166.js#L297)

```diff
-           return (rt[Bt]?.numAnimStates ?? 0) > 1 && !Lt.has(kt) ? kt : tt
+           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R3) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L3) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167, 204];
+ export const ids = [167];
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L7` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L5-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L5-L13) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L4-L7)

```diff
-   10638: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => gt,
-       shaderPackTextures: () => Lt
+   10017: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       Graph: () => VZ,
+       debug: () => dQ,
+       default: () => tQ,
+       graphlib: () => GZ,
+       layout: () => uQ,
+       util: () => EQ,
+       version: () => Gf
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L9-L11` → after: `L15-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L15-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L15-L242) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L9-L11)

```diff
-     var kt = Bt(8334);
-     let St = null,
-       Nt = null;
+     var aZ = Object.defineProperty,
+       sZ = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? aZ(ZZ, fZ, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: QZ
+       }) : ZZ[fZ] = QZ)(ZZ, "symbol" != typeof fZ ? fZ + "" : fZ, QZ),
+       GZ = {};
+     ((ZZ, fZ) => {
+       for (var QZ in fZ) aZ(ZZ, QZ, {
+         get: fZ[QZ],
+         enumerable: !0
+       })
+     })(GZ, {
+       Graph: () => VZ,
+       alg: () => zZ
+ ... (212 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L13-L21` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L244-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L244-L245) · [Before (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L13-L21)

```diff
-     function gt() {
-       return Nt ??= Promise.all([Bt.e(101), Bt.e(178)]).then((() => Bt(43893))).then((tt => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: rt,
-           textureNameToIndex: Bt,
-           textureAnimationData: Nt
-         } = tt;
-         return St ??= (0, kt.h)(Bt, Nt, rt), St
-       })), Nt
+     function NZ(ZZ, fZ) {
+       ZZ[fZ] ? ZZ[fZ]++ : ZZ[fZ] = 1
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L24-L26` → after: `L248-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L248-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L248-L263) · [Before (L24-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L24-L26)

```diff
-     function Lt() {
-       if (null === St) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return St
+     function gZ(ZZ, fZ) {
+       void 0 !== ZZ[fZ] && !--ZZ[fZ] && delete ZZ[fZ]
+     }
+ 
+     function IZ(ZZ, fZ, QZ, aZ) {
+       let sZ = "" + fZ,
+         GZ = "" + QZ;
+       if (!ZZ && sZ > GZ) {
+         let ZZ = sZ;
+         sZ = GZ, GZ = ZZ
+       }
+       return sZ + "\x01" + GZ + "\x01" + (void 0 === aZ ? "\0" : aZ)
+     }
+ 
+     function CZ(ZZ, fZ) {
+       return IZ(ZZ, fZ.v, fZ.w, fZ.name)
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L45` → after: `L267-L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L267-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L267-L277) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L45)

```diff
-       return tt === kt
+       let fZ = {
+           options: {
+             directed: ZZ.isDirected(),
+             multigraph: ZZ.isMultigraph(),
+             compound: ZZ.isCompound()
+           },
+           nodes: vZ(ZZ),
+           edges: uZ(ZZ)
+         },
+         QZ = ZZ.graph();
+       return void 0 !== QZ && (fZ.value = structuredClone(QZ)), fZ
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L49` → after: `L281-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L281-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L281-L288) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L49)

```diff
-       return [...tt.features]
+       return ZZ.nodes().map((fZ => {
+         let QZ = ZZ.node(fZ),
+           aZ = ZZ.parent(fZ),
+           sZ = {
+             v: fZ
+           };
+         return void 0 !== QZ && (sZ.value = QZ), void 0 !== aZ && (sZ.parent = aZ), sZ
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L56-L63` → after: `L292-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L292-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L292-L387) · [Before (L56-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L56-L63)

```diff
-       if ("object" !== typeof tt || null === tt || Array.isArray(tt)) return "The pack has no files.";
-       const rt = [];
-       for (const [Bt, kt] of Object.entries(tt)) {
-         if ("string" !== typeof kt) return `${Bt} isn't text.`;
-         rt.push({
-           path: Bt,
-           source: kt
-         })
+       return ZZ.edges().map((fZ => {
+         let QZ = ZZ.edge(fZ),
+           aZ = {
+             v: fZ.v,
+             w: fZ.w
+           };
+         return void 0 !== fZ.name && (aZ.name = fZ.name), void 0 !== QZ && (aZ.value = QZ), aZ
+       }))
+     }
+ 
+     function qZ(ZZ) {
+       let fZ = new rZ(ZZ.options);
+       return void 0 !== ZZ.value && fZ.setGraph(ZZ.value), ZZ.nodes.forEach((ZZ => {
+         fZ.setNode(ZZ.v, ZZ.value), ZZ.parent && fZ.setParent(ZZ.v, ZZ.parent)
+       })), ZZ.edges.forEach((ZZ => {
+         fZ.setEdge({
+ ... (80 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L65-L71` → after: `L389-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L389-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L389-L520) · [Before (L65-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L65-L71)

```diff
-       return rt.sort(((tt, rt) => xt(tt.path, rt.path))),
-         function(tt) {
-           if (0 === tt.length) return "The pack has no .wgsl files.";
-           if (tt.length > Lt) return `The pack has more than ${Lt} .wgsl files.`;
-           const rt = new Set;
-           for (const {
-               path: Bt
+       return ZZ.nodes().forEach((function(ZZ) {
+         fZ = [], sZ(ZZ), fZ.length && aZ.push(fZ)
+       })), aZ
+     }
+     var JZ = class {
+         constructor() {
+           this._arr = [], this._keyIndices = {}
+         }
+         size() {
+           return this._arr.length
+         }
+         keys() {
+           return this._arr.map((ZZ => ZZ.key))
+         }
+         has(ZZ) {
+           return ZZ in this._keyIndices
+ ... (116 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L73-L77` → after: `L522-L765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L522-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L522-L765) · [Before (L73-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L73-L77)

```diff
-             of tt) {
-             const tt = Ut(Bt);
-             if (null !== tt) return tt;
-             if (rt.has(Bt)) return `The pack has two files at ${Bt}.`;
-             rt.add(Bt)
+           })), rZ.lowlink === rZ.index) {
+           let ZZ, fZ = [];
+           do {
+             ZZ = QZ.pop();
+             let sZ = aZ[ZZ];
+             sZ && (sZ.onStack = !1), fZ.push(ZZ)
+           } while (pZ !== ZZ);
+           sZ.push(fZ)
+         }
+       }
+       return ZZ.nodes().forEach((function(ZZ) {
+         ZZ in aZ || GZ(ZZ)
+       })), sZ
+     }
+ 
+     function SZ(ZZ) {
+ ... (228 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L79-L80` → after: `L767-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L767-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L767-L788) · [Before (L79-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L79-L80)

```diff
-           return nt(tt) > gt ? `The pack's .wgsl files are over ${gt/1024} KB in total.` : null
-         }(rt) ?? rt
+           return QZ
+         }(fZ);
+         return ZZ(...QZ.map((fZ => ZZ(...fZ))))
+       }
+       return ZZ(...fZ)
+     }
+ 
+     function lZ(ZZ) {
+       let fZ = ZZ.nodes().map((fZ => {
+         let QZ = ZZ.node(fZ).rank;
+         return void 0 === QZ ? Number.MIN_VALUE : QZ
+       }));
+       return mZ(Math.max, fZ)
+     }
+ 
+     function xZ(ZZ, fZ) {
+ ... (6 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L84-L85` → after: `L797-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L797-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L797-L806) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L84-L85)

```diff
-       const rt = {};
-       for (const Bt of tt) rt[Bt.path] = Bt.source;
+       return ZZ + "" + ++jZ
+     }
+ 
+     function Zf(ZZ, fZ) {
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       null == fZ && (fZ = ZZ, ZZ = 0);
+       let aZ = ZZ => ZZ < fZ;
+       QZ < 0 && (aZ = ZZ => fZ < ZZ);
+       let sZ = [];
+       for (let GZ = ZZ; aZ(GZ); GZ += QZ) sZ.push(GZ);
```

#### 13. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L90` → after: `L811-L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L811-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L811-L842) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L90)

```diff
-       return tt < rt ? -1 : tt > rt ? 1 : 0
+       let QZ = {};
+       for (let aZ of fZ) void 0 !== ZZ[aZ] && (QZ[aZ] = ZZ[aZ]);
+       return QZ
+     }
+ 
+     function Qf(ZZ, fZ) {
+       let QZ;
+       return QZ = "string" == typeof fZ ? ZZ => ZZ[fZ] : fZ, Object.entries(ZZ).reduce(((ZZ, fZ) => {
+         let [aZ, sZ] = fZ;
+         return ZZ[aZ] = QZ(sZ, aZ), ZZ
+       }), {})
+     }
+     var af = "\0";
+ 
+     function sf(ZZ, fZ, QZ) {
+       var aZ, sZ, GZ, pZ, yZ, rZ;
+ ... (16 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L94-L97` → after: `L847-L857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L847-L857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L847-L857) · [Before (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L94-L97)

```diff
-       const rt = new TextEncoder;
-       let Bt = 0;
-       for (const {
-           source: kt
+       ZZ._prev._next = ZZ._next, ZZ._next._prev = ZZ._prev, delete ZZ._next, delete ZZ._prev
+     }
+ 
+     function yf(ZZ, fZ) {
+       if ("_next" !== ZZ && "_prev" !== ZZ) return fZ
+     }
+     var rf = class {
+         constructor() {
+           sZ(this, "_sentinel");
+           let ZZ = {};
+           ZZ._next = ZZ._prev = ZZ, this._sentinel = ZZ
```

#### 15. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L99` → after: `L859-L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L859-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L859-L1044) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L99)

```diff
-         of tt) Bt += rt.encode(kt).byteLength;
+         dequeue() {
+           let ZZ = this._sentinel,
+             fZ = ZZ._prev;
+           if (fZ !== ZZ) return pf(fZ), fZ
+         }
+         enqueue(ZZ) {
+           let fZ = this._sentinel;
+           ZZ._prev && ZZ._next && pf(ZZ), ZZ._next = fZ._next, fZ._next._prev = ZZ, fZ._next = ZZ, ZZ._prev = fZ
+         }
+         toString() {
+           let ZZ = [],
+             fZ = this._sentinel,
+             QZ = fZ._prev;
+           for (; QZ !== fZ;) ZZ.push(JSON.stringify(QZ, yf)), QZ = QZ._prev;
+           return "[" + ZZ.join(", ") + "]"
+         }
+ ... (170 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L104-L107` → after: `L1075-L1090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1075-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L1075-L1090) · [Before (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L104-L107)

```diff
-       if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
-       if (tt.length > Yt) return `A file path is over ${Yt} characters.`;
-       if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
-       return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
+       ZZ = function(ZZ) {
+         let fZ = (new VZ).setGraph(ZZ.graph());
+         return ZZ.nodes().forEach((QZ => fZ.setNode(QZ, ZZ.node(QZ)))), ZZ.edges().forEach((QZ => {
+           let aZ = fZ.edge(QZ.v, QZ.w) || {
+               weight: 0,
+               minlen: 1
+             },
+             sZ = ZZ.edge(QZ);
+           fZ.setEdge(QZ.v, QZ.w, {
+             weight: aZ.weight + sZ.weight,
+             minlen: Math.max(aZ.minlen, sZ.minlen)
+           })
+         })), fZ
+       }(ZZ), uf(ZZ);
+       let fZ, QZ, aZ = zf(ZZ);
+       for (ef(aZ), Sf(aZ, ZZ); fZ = Xf(aZ);) QZ = df(aZ, ZZ, fZ), Ef(aZ, ZZ, fZ, QZ)
```

#### 17. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L112-L119` → after: `L1094-L1283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1094-L1283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L1094-L1283) · [Before (L112-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L112-L119)

```diff
-       let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const kt = new Map;
-       rt.forEach(((tt, rt) => {
-         let {
-           numAnimStates: Bt,
-           animStartIdx: St
-         } = tt;
-         for (let Nt = 1; Nt < Bt; Nt++) kt.set(St + Nt - 1, rt)
+       let QZ = bf(ZZ, ZZ.nodes());
+       QZ = QZ.slice(0, QZ.length - 1), QZ.forEach((QZ => function(ZZ, fZ, QZ) {
+         let aZ = ZZ.node(QZ).parent,
+           sZ = ZZ.edge(QZ, aZ);
+         sZ.cutvalue = Lf(ZZ, fZ, QZ)
+       }(ZZ, fZ, QZ)))
+     }
+ 
+     function Lf(ZZ, fZ, QZ) {
+       let aZ = ZZ.node(QZ).parent,
+         sZ = !0,
+         GZ = fZ.edge(QZ, aZ),
+         pZ = 0;
+       GZ || (sZ = !1, GZ = fZ.edge(aZ, QZ)), pZ = GZ.weight;
+       let yZ = fZ.nodeEdges(QZ);
+       return yZ && yZ.forEach((GZ => {
+ ... (174 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L121-L132` → after: `L1285-L1326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1285-L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L1285-L1326) · [Before (L121-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L121-L132)

```diff
-       const St = Object.entries(tt),
-         Nt = new Map;
-       for (const [it, Wt] of St) {
-         const tt = Mt.exec(it);
-         "1" === tt?.[2] && Nt.set(tt[1], Wt + 1)
-       }
-       const gt = tt => {
-           const rt = Mt.exec(tt);
-           return rt && Nt.has(rt[1]) ? {
-             root: rt[1],
-             rotation: Number(rt[2]) - 1
-           } : null
+       let NZ = TZ(ZZ, "_bt"),
+         gZ = TZ(ZZ, "_bb"),
+         IZ = ZZ.node(pZ);
+       ZZ.setParent(NZ, pZ), IZ.borderTop = NZ, ZZ.setParent(gZ, pZ), IZ.borderBottom = gZ, rZ.forEach((yZ => {
+         var rZ;
+         Df(ZZ, fZ, QZ, aZ, sZ, GZ, yZ);
+         let IZ = ZZ.node(yZ),
+           CZ = IZ.borderTop ? IZ.borderTop : yZ,
+           KZ = IZ.borderBottom ? IZ.borderBottom : yZ,
+           vZ = IZ.borderTop ? aZ : 2 * aZ,
+           uZ = CZ !== KZ ? 1 : sZ - (null != (rZ = GZ[pZ]) ? rZ : 0) + 1;
+         ZZ.setEdge(NZ, CZ, {
+           weight: vZ,
+           minlen: uZ,
+           nestingEdge: !0
+         }), ZZ.setEdge(KZ, gZ, {
+ ... (26 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L134-L137` → after: `L1328-L1664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1328-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L1328-L1664) · [Before (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L134-L137)

```diff
-         Lt = new Set(St.map((tt => {
-           let [rt] = tt;
-           return gt(rt)?.root ?? rt
-         }))),
+         yZ = sZ[fZ][GZ - 1],
+         rZ = DZ(ZZ, "border", pZ, QZ);
+       sZ[fZ][GZ] = rZ, ZZ.setParent(rZ, aZ), yZ && ZZ.setEdge(yZ, rZ, {
+         weight: 1
+       })
+     }
+ 
+     function Ff(ZZ) {
+       var fZ;
+       let QZ = null == (fZ = ZZ.graph().rankdir) ? void 0 : fZ.toLowerCase();
+       ("bt" === QZ || "rl" === QZ) && function(ZZ) {
+         ZZ.nodes().forEach((fZ => mf(ZZ.node(fZ)))), ZZ.edges().forEach((fZ => {
+           var QZ;
+           let aZ = ZZ.edge(fZ);
+           null == (QZ = aZ.points) || QZ.forEach(mf), Object.hasOwn(aZ, "y") && mf(aZ)
+         }))
+ ... (321 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L139-L168` → after: `L1666-L2030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1666-L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L1666-L2030) · [Before (L139-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L139-L168)

```diff
-           const kt = tt.replace(/_?0$/, "");
-           return (rt[Bt]?.numAnimStates ?? 0) > 1 && !Lt.has(kt) ? kt : tt
-         },
-         Dt = new Map;
-       for (const [Mt, it] of St) Dt.set(it, Yt(gt(Mt)?.root ?? Mt, it));
-       const dt = St.reduce(((tt, rt) => {
-           let [, Bt] = rt;
-           return Math.max(tt, Bt + 1)
-         }), 0),
-         xt = Array.from({
-           length: dt
-         }, ((tt, rt) => ({
-           id: rt + 1,
-           rotation: 0
-         }))),
-         nt = new Map,
- ... (14 more removed lines; see GitHub link above)
+           aZ.has(ZZ) || aZ.set(ZZ, []), aZ.get(ZZ).push(fZ)
+         };
+       for (let GZ of ZZ.nodes()) {
+         let fZ = ZZ.node(GZ);
+         if ("number" == typeof fZ.rank && sZ(fZ.rank, GZ), "number" == typeof fZ.minRank && "number" == typeof fZ.maxRank)
+           for (let ZZ = fZ.minRank; ZZ <= fZ.maxRank; ZZ++) ZZ !== fZ.rank && sZ(ZZ, GZ)
+       }
+       return fZ.map((function(fZ) {
+         return aQ(ZZ, fZ, QZ, aZ.get(fZ) || [])
+       }))
+     }
+ 
+     function pQ(ZZ, fZ, QZ, aZ) {
+       let sZ = !0,
+         GZ = new VZ;
+       ZZ.forEach((function(ZZ) {
+ ... (349 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L170-L179` → after: `L2032-L2064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R2032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L2032-L2064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L2032-L2064) · [Before (L170-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L170-L179)

```diff
-           continue
-         }
-         const Bt = Dt.get(it),
-           St = tt?.root ?? Mt;
-         if (Bt !== St && Ut.set(St, {
-             name: St,
-             texture: Bt,
-             kind: "frame"
-           }), tt) {
-           const rt = Nt.get(tt.root);
+           let yZ = ZZ.children(aZ);
+           yZ.forEach((fZ => {
+             let QZ = {
+               ...ZZ.node(fZ)
+             };
+             pZ.setNode(fZ, QZ);
+             let sZ = ZZ.parent(fZ);
+             sZ && sZ !== aZ && yZ.includes(sZ) && pZ.setParent(fZ, sZ)
+           }));
+           let rZ = new Set;
+           ZZ.edges().forEach((fZ => {
+             let QZ = qQ(ZZ, fZ.v, aZ),
+               sZ = qQ(ZZ, fZ.w, aZ);
+             if (QZ && sZ && QZ !== sZ) {
+               let aZ = `${QZ}\0${sZ}`;
+               rZ.has(aZ) || (rZ.add(aZ), pZ.setEdge(QZ, sZ, {
+ ... (17 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L182-L203` → after: `L2120-L2239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R2120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L2120-L2239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L2120-L2239) · [Before (L182-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L182-L203)

```diff
-             rotation: tt.rotation
-           }, nt.set(Bt, rt), Ut.set(Mt, {
-             name: Mt,
-             texture: Bt,
-             kind: "rotation"
-           })
-         } else nt.set(Bt, it + 1)
-       }
-       for (const Mt of nt.keys()) Ut.delete(Mt);
-       for (const [Mt, it] of Bt) {
-         const tt = nt.get(it);
-         void 0 === tt || nt.has(Mt) || (nt.set(Mt, tt), Ut.delete(Mt))
-       }
-       return {
-         named: [...nt].sort(((tt, rt) => {
-           let [Bt] = tt, [kt] = rt;
- ... (6 more removed lines; see GitHub link above)
+             node: QZ,
+             parent: KZ.get(fZ)
+           }), ZZ.removeNode(fZ))
+         }));
+         let yZ = CZ.filter((ZZ => {
+             let {
+               edge: QZ
+             } = ZZ;
+             return fZ.includes(QZ.v) || fZ.includes(QZ.w)
+           })),
+           rZ = GZ[QZ];
+         aZ && (pZ.push({
+           clusterId: QZ,
+           subgraph: aZ._dagreClusterSubgraph,
+           bounds: rZ,
+           children: fZ,
+ ... (104 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L205-L207` → after: `L2241-L2493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R2241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L2241-L2493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/167.js#L2241-L2493) · [Before (L205-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/167.js#L205-L207)

```diff
-         })),
-         aliases: [...Ut.values()],
-         layers: xt
+         }))
+       }(ZZ))), fZ("    acyclic", (() => Kf(ZZ, yZ))), fZ("    nestingGraph.run", (() => Vf(ZZ))), fZ("    rank", (() => Hf(YZ(ZZ)))), fZ("    injectEdgeLabelProxies", (() => function(ZZ) {
+         ZZ.edges().forEach((fZ => {
+           let QZ = ZZ.edge(fZ);
+           if (QZ.width && QZ.height) {
+             let QZ = ZZ.node(fZ.v),
+               aZ = {
+                 rank: (ZZ.node(fZ.w).rank - QZ.rank) / 2 + QZ.rank,
+                 e: fZ
+               };
+             DZ(ZZ, "edge-proxy", aZ, "_ep")
+           }
+         }))
+       }(ZZ))), fZ("    removeEmptyRanks", (() => function(ZZ) {
+         let fZ = ZZ.nodes().map((fZ => ZZ.node(fZ).rank)).filter((ZZ => void 0 !== ZZ)),
+           QZ = mZ(Math.min, fZ),
+ ... (237 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L5-L141` → after: `L4-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L4-L92) · [Before (L5-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L5-L141)

```diff
-   9755: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       Graph: () => At,
-       debug: () => yB,
-       default: () => pB,
-       graphlib: () => Nt,
-       layout: () => MB,
-       util: () => FB,
-       version: () => gr
-     });
-     var kt = Object.defineProperty,
-       St = (tt, rt, Bt) => ((tt, rt, Bt) => rt in tt ? kt(tt, rt, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Bt
- ... (121 more removed lines; see GitHub link above)
+     10083: (ZZ, fZ, QZ) => {
+       QZ.d(fZ, {
+         c: () => iZ,
+         e: () => NZ,
+         f: () => CZ,
+         i: () => SZ,
+         l: () => VZ,
+         m: () => zZ,
+         q: () => IZ,
+         t: () => rZ,
+         w: () => uZ,
+         x: () => XZ
+       });
+       var aZ = QZ(10036),
+         sZ = QZ(10085);
+       const GZ = {
+ ... (73 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L143-L193` → after: `L94-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L94-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L94-L110) · [Before (L143-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L143-L193)

```diff
-           let Bt;
-           return Bt = this.isDirected() ? this.successors(tt) : this.neighbors(tt), 0 === (null != (rt = null == Bt ? void 0 : Bt.length) ? rt : 0)
-         }
-         filterNodes(tt) {
-           let rt = new this.constructor({
-             directed: this._isDirected,
-             multigraph: this._isMultigraph,
-             compound: this._isCompound
-           });
-           rt.setGraph(this.graph()), Object.entries(this._nodes).forEach((Bt => {
-             let [kt, St] = Bt;
-             tt(kt) && rt.setNode(kt, St)
-           })), Object.values(this._edgeObjs).forEach((tt => {
-             rt.hasNode(tt.v) && rt.hasNode(tt.w) && rt.setEdge(tt, this.edge(tt))
-           }));
-           let Bt = {},
- ... (35 more removed lines; see GitHub link above)
+           const fZ = aZ[1],
+             CZ = rZ(ZZ, aZ.index + aZ[0].length);
+           if (null === CZ) continue;
+           const KZ = Object.hasOwn(GZ, fZ) ? GZ[fZ] : void 0;
+           if (void 0 !== KZ) {
+             var zZ;
+             const ZZ = NZ(CZ[KZ], uZ),
+               aZ = null === ZZ ? void 0 : (null !== (zZ = QZ.messages) && void 0 !== zZ ? zZ : []).find((QZ => {
+                 var aZ;
+                 const GZ = void 0 === QZ.line || null === (aZ = /\bapi\.(\w+)/.exec(QZ.line)) || void 0 === aZ ? void 0 : aZ[1];
+                 return (0, sZ.d)(QZ.where) === vZ && !QZ.text.includes("\u2026") && yZ(QZ.text) === yZ(ZZ) && (void 0 === GZ || GZ === fZ)
+               }));
+             var hZ;
+             if (void 0 !== aZ) return {
+               where: aZ.where,
+               line: null !== (hZ = aZ.line) && void 0 !== hZ ? hZ : null,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L195-L218` → after: `L112-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L112-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L112-L124) · [Before (L195-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L195-L218)

```diff
-             return kt && (gt.name = kt), gt
-           }(this._isDirected, St, Nt, gt);
-           return St = nt.v, Nt = nt.w, Object.freeze(nt), this._edgeObjs[dt] = nt, Dt(this._preds[Nt], St), Dt(this._sucs[St], Nt), this._in[Nt][dt] = nt, this._out[St][dt] = nt, this._edgeCount++, this
-         }
-         edge(tt, rt, Bt) {
-           let kt = 1 === arguments.length ? nt(this._isDirected, tt) : xt(this._isDirected, tt, rt, Bt);
-           return this._edgeLabels[kt]
-         }
-         edgeAsObj(tt, rt, Bt) {
-           let kt = 1 === arguments.length ? this.edge(tt) : this.edge(tt, rt, Bt);
-           return "object" != typeof kt || null === kt ? {
-             label: kt
-           } : kt
-         }
-         hasEdge(tt, rt, Bt) {
-           return (1 === arguments.length ? nt(this._isDirected, tt) : xt(this._isDirected, tt, rt, Bt)) in this._edgeLabels
- ... (8 more removed lines; see GitHub link above)
+             continue
+           }
+           if (!pZ.has(fZ)) continue;
+           const JZ = CZ.flatMap((ZZ => {
+               const fZ = NZ(ZZ, uZ);
+               return null === fZ ? [] : [fZ]
+             })),
+             cZ = 0 === JZ.length ? void 0 : (null !== (qZ = QZ.calls) && void 0 !== qZ ? qZ : []).find((ZZ => ZZ.name === fZ && (0, sZ.d)(ZZ.where) === vZ && ZZ.strings.join("\n") === JZ.join("\n") && (void 0 === ZZ.line || IZ(CZ[0], ZZ.line, vZ, QZ)) && (gZ || void 0 === ZZ.line … [truncated]
+           var oZ;
+           if (void 0 !== cZ) return {
+             where: cZ.where,
+             line: null !== (oZ = cZ.line) && void 0 !== oZ ? oZ : null,
+             text: cZ.strings.join(", ")
```

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L242-L257` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L127) · [Before (L242-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L242-L257)

```diff
-       };
- 
-     function Dt(tt, rt) {
-       tt[rt] ? tt[rt]++ : tt[rt] = 1
-     }
- 
-     function dt(tt, rt) {
-       void 0 !== tt[rt] && !--tt[rt] && delete tt[rt]
-     }
- 
-     function xt(tt, rt, Bt, kt) {
-       let St = "" + rt,
-         Nt = "" + Bt;
-       if (!tt && St > Nt) {
-         let tt = St;
-         St = Nt, Nt = tt
+         return null
```

#### 5. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L259-L379` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L129-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L129-L130) · [Before (L259-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L259-L379)

```diff
-       return St + "\x01" + Nt + "\x01" + (void 0 === kt ? "\0" : kt)
-     }
- 
-     function nt(tt, rt) {
-       return xt(tt, rt.v, rt.w, rt.name)
-     }
- 
-     function Ut(tt) {
-       let rt = {
-           options: {
-             directed: tt.isDirected(),
-             multigraph: tt.isMultigraph(),
-             compound: tt.isCompound()
-           },
-           nodes: Mt(tt),
-           edges: it(tt)
- ... (105 more removed lines; see GitHub link above)
+       const KZ = /^\s*api\.\w+\s*\(/,
+         vZ = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
```

#### 6. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L381-L383` → after: `L132-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L132-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L132-L152) · [Before (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L381-L383)

```diff
-     function Xt(tt) {
-       let rt, Bt = {},
-         kt = [];
+       function uZ(ZZ, fZ, QZ) {
+         if (null === ZZ || ZZ.length > aZ.t) return null;
+         const sZ = ZZ.split("\n"),
+           GZ = [],
+           pZ = [];
+         let yZ = "";
+         for (const aZ of sZ) {
+           const ZZ = qZ(aZ) && !hZ(yZ) ? CZ(aZ, fZ, QZ) : null;
+           null !== ZZ && oZ(aZ, ZZ, QZ) ? GZ.push({
+             line: aZ.trim(),
+             done: ZZ
+           }) : pZ.push(aZ), "" === aZ.trim() || /^\s*\/\//.test(aZ) || (yZ = aZ)
+         }
+         const rZ = pZ.join("\n").trim(),
+           NZ = rZ.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
+           gZ = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(NZ);
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L386-L387` → after: `L155-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L155-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L155-L158) · [Before (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L386-L387)

```diff
-         var Nt, gt;
-         kt in Bt || (Bt[kt] = !0, rt.push(kt), null == (Nt = tt.successors(kt)) || Nt.forEach(St), null == (gt = tt.predecessors(kt)) || gt.forEach(St))
+         const fZ = KZ.exec(ZZ);
+         if (null === fZ) return !1;
+         const QZ = zZ(ZZ, fZ[0].length);
+         return null !== QZ && /^\s*;?\s*(?:\/\/.*)?$/.test(ZZ.slice(QZ + 1))
```

#### 8. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L389-L423` → after: `L160-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L160-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L160-L171) · [Before (L389-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L389-L423)

```diff
-       return tt.nodes().forEach((function(tt) {
-         rt = [], St(tt), rt.length && kt.push(rt)
-       })), kt
-     }
-     var Qt = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
-           return this._arr.length
-         }
-         keys() {
-           return this._arr.map((tt => tt.key))
-         }
-         has(tt) {
-           return tt in this._keyIndices
- ... (19 more removed lines; see GitHub link above)
+ 
+       function zZ(ZZ, fZ) {
+         let QZ = 0,
+           aZ = null;
+         for (let sZ = fZ; sZ < ZZ.length; sZ++) {
+           const fZ = ZZ[sZ];
+           if (null !== aZ) "\\" === fZ ? sZ++ : fZ === aZ && (aZ = null);
+           else if ('"' === fZ || "'" === fZ || "`" === fZ) aZ = fZ;
+           else if ("([{".includes(fZ)) QZ++;
+           else if (")]}".includes(fZ)) {
+             if (0 === QZ) return sZ;
+             QZ--
```

#### 9. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L447-L504` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L174-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L174-L175) · [Before (L447-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L447-L504)

```diff
-         _decrease(tt) {
-           let rt, Bt = this._arr,
-             kt = Bt[tt].priority;
-           for (; 0 !== tt && (rt = tt >> 1, !(Bt[rt].priority < kt));) this._swap(tt, rt), tt = rt
-         }
-         _swap(tt, rt) {
-           let Bt = this._arr,
-             kt = this._keyIndices,
-             St = Bt[tt],
-             Nt = Bt[rt];
-           Bt[tt] = Nt, Bt[rt] = St, kt[Nt.key] = tt, kt[St.key] = rt
-         }
-       },
-       wt = () => 1;
- 
-     function ht(tt, rt, Bt, kt) {
- ... (42 more removed lines; see GitHub link above)
+         return null
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L507-L529` → after: `L178-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L178-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L178-L205) · [Before (L507-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L507-L529)

```diff
-         var Lt;
-         let Yt = kt[gt] = {
-           onStack: !0,
-           lowlink: rt,
-           index: rt++
-         };
-         if (Bt.push(gt), null == (Lt = tt.successors(gt)) || Lt.forEach((function(tt) {
-             if (tt in kt) {
-               let rt = kt[tt];
-               null != rt && rt.onStack && (Yt.lowlink = Math.min(Yt.lowlink, rt.index))
-             } else {
-               Nt(tt);
-               let rt = kt[tt];
-               rt && (Yt.lowlink = Math.min(Yt.lowlink, rt.lowlink))
-             }
-           })), Yt.lowlink === Yt.index) {
- ... (7 more removed lines; see GitHub link above)
+         const fZ = ZZ.replace(/\/\/.*$/, "").trim();
+         return vZ.test(fZ) && !/[{;]$/.test(fZ)
+       }
+ 
+       function oZ(ZZ, fZ, QZ) {
+         var aZ, sZ;
+         if (!pZ.has(null !== (aZ = HZ(ZZ)) && void 0 !== aZ ? aZ : "") || null === fZ.line) return !0;
+         const GZ = gZ(ZZ),
+           yZ = DZ(null !== (sZ = null === QZ || void 0 === QZ ? void 0 : QZ.constants) && void 0 !== sZ ? sZ : []);
+         return null !== GZ && nZ(GZ, fZ.line, yZ)
+       }
+ 
+       function nZ(ZZ, fZ, QZ) {
+         var aZ, sZ;
+         let GZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const pZ = gZ(fZ);
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L532-L535` → after: `L209-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L209-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L209-L218) · [Before (L532-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L532-L535)

```diff
-       return tt.nodes().forEach((function(tt) {
-         tt in kt || Nt(tt)
-       })), St
-     }
+       const JZ = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         cZ = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         bZ = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         AZ = /`([^`\n]+)`/g,
+         WZ = 1e3;
```

#### 12. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L537-L565` → after: `L220-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L220-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L220-L245) · [Before (L537-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L537-L565)

```diff
-     function Pt(tt) {
-       return jt(tt).filter((function(rt) {
-         var Bt;
-         let kt = rt[0];
-         return !!kt && (rt.length > 1 || 1 === rt.length && (null != (Bt = tt.outEdges(kt, kt)) ? Bt : []).length > 0)
-       }))
-     }
-     var ct = () => 1;
- 
-     function bt(tt, rt, Bt) {
-       return function(tt, rt, Bt) {
-         let kt = {},
-           St = tt.nodes();
-         return St.forEach((function(tt) {
-           let Nt = {};
-           kt[tt] = Nt, Nt[tt] = {
- ... (13 more removed lines; see GitHub link above)
+       function SZ(ZZ, fZ) {
+         if (null === fZ || void 0 === fZ || ZZ.length > WZ || !ZZ.includes("api.")) return null;
+         const QZ = new Set([...ZZ.matchAll(sZ.c)].map((ZZ => {
+           let [fZ] = ZZ;
+           return fZ
+         })));
+         if (QZ.size > 1 || 0 === QZ.size && !bZ.test(ZZ)) return null;
+         const aZ = 1 === QZ.size ? [...QZ][0] : "onPlayerJoin",
+           GZ = DZ(fZ.constants);
+         for (const [, gZ] of ZZ.matchAll(AZ))
+           for (const ZZ of gZ.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+             var pZ;
+             const QZ = ZZ[1],
+               IZ = Object.hasOwn(cZ, QZ) ? cZ[QZ] : void 0,
+               CZ = void 0 === IZ ? null : rZ(gZ, ZZ.index + ZZ[0].length),
+               KZ = null === CZ || void 0 === IZ ? null : NZ(CZ[IZ], GZ);
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L567-L583` → after: `L247-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L247-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L247-L281) · [Before (L567-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L567-L583)

```diff
-           }))
-         })), St.forEach((function(tt) {
-           let rt = kt[tt];
-           rt && St.forEach((function(Bt) {
-             let Nt = kt[Bt];
-             Nt && St.forEach((function(Bt) {
-               let kt = Nt[tt],
-                 St = rt[Bt],
-                 gt = Nt[Bt];
-               if (kt && St && gt) {
-                 let tt = kt.distance + St.distance;
-                 tt < gt.distance && (gt.distance = tt, gt.predecessor = St.predecessor)
-               }
-             }))
-           }))
-         })), kt
- ... (1 more removed lines; see GitHub link above)
+           }
+         return null
+       }
+       const LZ = 4,
+         eZ = 2,
+         MZ = 50;
+ 
+       function XZ(ZZ) {
+         var fZ, QZ;
+         if (null === ZZ || void 0 === ZZ) return null;
+         const aZ = (null !== (fZ = ZZ.calls) && void 0 !== fZ ? fZ : []).flatMap((ZZ => {
+             let {
+               name: fZ,
+               strings: QZ,
+               where: aZ
+             } = ZZ;
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L585-L590` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L283) · [Before (L585-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L585-L590)

```diff
-         return null != (Bt = tt.outEdges(rt)) ? Bt : []
-       })
-     }
-     var mt = class extends Error {
-       constructor(tt) {
-         super(tt), this.name = "CycleException"
+         return ZZ.length <= 1 ? null !== (fZ = ZZ[0]) && void 0 !== fZ ? fZ : "" : `${ZZ.slice(0,-1).join(", ")} and ${ZZ[ZZ.length-1]}`
```

#### 15. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L592` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L285) · [Before (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L592)

```diff
-     };
+       const EZ = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
```

#### 16. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L594-L611` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L287-L288) · [Before (L594-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L594-L611)

```diff
-     function yt(tt) {
-       let rt = {},
-         Bt = {},
-         kt = [];
-       if (tt.sinks().forEach((function St(Nt) {
-           var gt;
-           if (Nt in Bt) throw new mt;
-           Nt in rt || (Bt[Nt] = !0, rt[Nt] = !0, null == (gt = tt.predecessors(Nt)) || gt.forEach(St), delete Bt[Nt], kt.push(Nt))
-         })), Object.keys(rt).length !== tt.nodeCount()) throw new mt;
-       return kt
-     }
- 
-     function Ft(tt) {
-       try {
-         yt(tt)
-       } catch (rt) {
- ... (2 more removed lines; see GitHub link above)
+       function tZ(ZZ) {
+         return new Set(ZZ.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((ZZ => "" === ZZ || EZ.has(ZZ) ? [] : /^(?:minutes?|mins?)$/.test(ZZ) ? ["min"] : /^(?:seconds?|secs?)$/.test(ZZ) ? ["sec"] : [ZZ.length > 3 && ZZ … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L616-L653` → after: `L291-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L291-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L291-L296) · [Before (L616-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L616-L653)

```diff
-     function pt(tt, rt, Bt, kt, St) {
-       Array.isArray(rt) || (rt = [rt]);
-       let Nt = rt => {
-           var Bt;
-           return null != (Bt = tt.isDirected() ? tt.successors(rt) : tt.neighbors(rt)) ? Bt : []
-         },
-         gt = {};
-       return rt.forEach((function(rt) {
-         if (!tt.hasNode(rt)) throw new Error("Graph does not have node: " + rt);
-         St = st(tt, rt, "post" === Bt, gt, Nt, kt, St)
-       })), St
-     }
- 
-     function st(tt, rt, Bt, kt, St, Nt, gt) {
-       return rt in kt || (kt[rt] = !0, Bt || (gt = Nt(gt, rt)), St(rt).forEach((function(rt) {
-         gt = st(tt, rt, Bt, kt, St, Nt, gt)
- ... (22 more removed lines; see GitHub link above)
+       function iZ(ZZ, fZ) {
+         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const aZ = tZ(ZZ),
+           sZ = tZ(fZ);
+         return aZ.size >= 2 && aZ.size >= QZ * sZ.size && [...aZ].every((ZZ => sZ.has(ZZ)))
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L656-L661` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L299-L300) · [Before (L656-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L656-L661)

```diff
-         let Bt = tt.v === kt ? tt.w : tt.v,
-           St = gt.priority(Bt);
-         if (void 0 !== St) {
-           let Lt = rt(tt);
-           Lt < St && (Nt[Bt] = kt, gt.decrease(Bt, Lt))
-         }
+         var fZ, QZ;
+         return void 0 === ZZ ? null : null !== (fZ = null === (QZ = /\bapi\.(\w+)/.exec(ZZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : null
```

#### 19. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L663-L674` → after: `L302-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L302-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L302-L320) · [Before (L663-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L663-L674)

```diff
-       if (0 === tt.nodeCount()) return St;
-       tt.nodes().forEach((function(tt) {
-         gt.add(tt, Number.POSITIVE_INFINITY), St.setNode(tt)
-       }));
-       let Dt = tt.nodes()[0];
-       void 0 !== Dt && gt.decrease(Dt, 0);
-       let dt = !1;
-       for (; gt.size() > 0;) {
-         if (kt = gt.removeMin(), kt in Nt) St.setEdge(kt, Nt[kt]);
-         else {
-           if (dt) throw new Error("Input graph is not connected: " + tt);
-           dt = !0
+       const PZ = .7,
+         UZ = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+         kZ = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+       function VZ(ZZ, fZ, QZ, pZ, gZ) {
+         var IZ, KZ;
+         if (null === ZZ || null === fZ || null === gZ || void 0 === gZ || ZZ.length > aZ.t) return null;
+         const vZ = (null !== (IZ = gZ.messages) && void 0 !== IZ ? IZ : []).filter((ZZ => !ZZ.text.includes("\u2026"))),
+           uZ = DZ(gZ.constants),
+           qZ = [];
+         for (const aZ of ZZ.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+           const fZ = aZ[1],
+             QZ = Object.hasOwn(GZ, fZ) ? GZ[fZ] : void 0,
+             sZ = void 0 === QZ ? null : rZ(ZZ, aZ.index + aZ[0].length),
+             pZ = null === sZ || void 0 === QZ ? null : NZ(sZ[QZ], uZ);
+           null !== pZ && qZ.push({
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L676-L697` → after: `L322-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L322-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L322-L357) · [Before (L676-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L676-L697)

```diff
-         null == (Bt = tt.nodeEdges(kt)) || Bt.forEach(Lt)
-       }
-       return St
-     }
- 
-     function Jt(tt, rt, Bt, kt) {
-       return function(tt, rt, Bt, kt) {
-         if (void 0 === Bt) return ht(tt, rt, Bt, kt);
-         let St = !1,
-           Nt = tt.nodes();
-         for (let gt = 0; gt < Nt.length; gt++) {
-           let Lt = Nt[gt];
-           if (void 0 === Lt) continue;
-           let Yt = kt(Lt);
-           for (let tt = 0; tt < Yt.length; tt++) {
-             let rt = Yt[tt];
- ... (6 more removed lines; see GitHub link above)
+         if (/\breplace\b/i.test(fZ)) {
+           var zZ, hZ, oZ;
+           const ZZ = null === (zZ = /`([^`\n]+)`/.exec(fZ)) || void 0 === zZ || null === (hZ = zZ[1]) || void 0 === hZ ? void 0 : hZ.replace(/\s+/g, " ").trim(),
+             QZ = void 0 === ZZ ? void 0 : vZ.find((fZ => void 0 !== fZ.line && fZ.line.replace(/\s+/g, " ").trim() === ZZ));
+           return void 0 !== QZ && 1 === qZ.length && HZ(QZ.line) === qZ[0].name && iZ(qZ[0].text, QZ.text, PZ) && yZ(qZ[0].text) !== yZ(QZ.text) ? {
+             kind: "sameWords",
+             where: QZ.where,
+             line: null !== (oZ = QZ.line) && void 0 !== oZ ? oZ : null,
+             text: QZ.text
+           } : null
+         }
+         const nZ = new Set(gZ.callbacks.map((ZZ => {
+             let {
+               name: fZ
+             } = ZZ;
+             return fZ
+ ... (20 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L701-L702` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L360-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L360-L361) · [Before (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L701-L702)

```diff
-         return ht(tt, rt, Bt, kt)
-       }(tt, rt, Bt, null != kt ? kt : rt => {
+         const WZ = bZ.find((ZZ => void 0 !== ZZ.line && /\bapi\.sendMessage\b/.test(ZZ.line))),
+           SZ = UZ.test(`${null!==QZ&&void 0!==QZ?QZ:""}\n${pZ}`);
```

#### 22. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L704-L736` → after: `L363-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L363-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L363-L379) · [Before (L704-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L704-L736)

```diff
-         return null != (Bt = tt.outEdges(rt)) ? Bt : []
-       })
-     }
-     var At = Yt;
- 
-     function qt(tt, rt, Bt, kt) {
-       let St = kt;
-       for (; tt.hasNode(St);) St = tr(kt);
-       return Bt.dummy = rt, tt.setNode(St, Bt), St
-     }
- 
-     function zt(tt) {
-       let rt = new At({
-         multigraph: tt.isMultigraph()
-       }).setGraph(tt.graph());
-       return tt.nodes().forEach((Bt => {
- ... (17 more removed lines; see GitHub link above)
+         if ("onPlayerJoin" === cZ && void 0 !== WZ && SZ && qZ.some((ZZ => {
+             let {
+               name: fZ
+             } = ZZ;
+             return "sendMessage" === fZ
+           }))) return {
+           kind: "secondMessage",
+           where: WZ.where,
+           line: null !== (LZ = WZ.line) && void 0 !== LZ ? LZ : null,
+           text: WZ.text
+         };
+         const eZ = (null !== (KZ = gZ.calls) && void 0 !== KZ ? KZ : []).filter((ZZ => "giveItem" === ZZ.name && (0, sZ.d)(ZZ.where) === cZ && void 0 !== ZZ.strings[0]));
+         return kZ.test(null !== QZ && void 0 !== QZ ? QZ : "") && ZZ.split("\n").some((ZZ => /\bapi\.giveItem\s*\(/.test(ZZ) && null !== CZ(ZZ, fZ, gZ, !0))) && eZ.length > 0 ? {
+           kind: "gives",
+           where: cZ,
+           items: [...new Set(eZ.map((ZZ => ZZ.strings[0])))]
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L738-L769` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L381-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L381-L393) · [Before (L738-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L738-L769)

```diff
-     }
- 
-     function ot(tt) {
-       let rt = rr(It(tt) + 1).map((() => []));
-       return tt.nodes().forEach((Bt => {
-         let kt = tt.node(Bt),
-           St = kt.rank;
-         void 0 !== St && (rt[St] || (rt[St] = []), rt[St][kt.order] = Bt)
-       })), rt
-     }
- 
-     function et(tt, rt, Bt, kt) {
-       let St = {
-         width: 0,
-         height: 0
-       };
- ... (16 more removed lines; see GitHub link above)
+ 
+       function DZ(ZZ) {
+         return new Map(ZZ.flatMap((ZZ => {
+           var fZ;
+           let {
+             name: QZ,
+             value: aZ
+           } = ZZ;
+           const sZ = null === (fZ = /^(["'`])(.*)\1$/.exec(aZ)) || void 0 === fZ ? void 0 : fZ[2];
+           return void 0 === sZ ? [] : [
+             [QZ, sZ]
+           ]
+         })))
```

#### 24. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L771-L787` → after: `L395-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L395-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L395-L408) · [Before (L771-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L771-L787)

```diff
-       return tt(...rt)
-     }
- 
-     function It(tt) {
-       let rt = tt.nodes().map((rt => {
-         let Bt = tt.node(rt).rank;
-         return void 0 === Bt ? Number.MIN_VALUE : Bt
-       }));
-       return vt(Math.max, rt)
-     }
- 
-     function Gt(tt, rt) {
-       let Bt = Date.now();
-       try {
-         return rt()
-       } finally {
- ... (1 more removed lines; see GitHub link above)
+     },
+     10085: (ZZ, fZ, QZ) => {
+       QZ.d(fZ, {
+         b: () => sZ,
+         c: () => aZ,
+         d: () => GZ,
+         g: () => pZ,
+         j: () => yZ
+       });
+       const aZ = /\b(?:on[A-Z]\w*|tick)\b/g,
+         sZ = /tick|loop|update/i;
+ 
+       function GZ(ZZ) {
+         return ZZ.split(" > ")[0].trim()
```

#### 25. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L962-L966` → after: `L411-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L411-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L411-L413) · [Before (L962-L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L962-L966)

```diff
-         function Nt(rt) {
-           Object.hasOwn(St, rt) || (St[rt] = !0, kt[rt] = !0, tt.outEdges(rt).forEach((tt => {
-             Object.hasOwn(kt, tt.w) ? Bt.push(tt) : Nt(tt.w)
-           })), delete kt[rt])
-         }
+       function pZ(ZZ) {
+         return ZZ.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((ZZ => ZZ.split(">").map((ZZ => ZZ.trim()))))
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L968-L973` → after: `L415-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L415-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L415-L439) · [Before (L968-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L968-L973)

```diff
-         function gt(Nt) {
-           var Lt;
-           Object.hasOwn(St, Nt) || (St[Nt] = !0, kt[Nt] = !0, null == (Lt = tt.outEdges(Nt)) || Lt.forEach((St => {
-             var Lt, Yt;
-             Object.hasOwn(kt, St.w) || (null == (Lt = rt.node(Nt)) ? void 0 : Lt.rank) > (null == (Yt = rt.node(St.w)) ? void 0 : Yt.rank) && function(tt, rt, Bt) {
-               let kt = new Set;
+       function yZ(ZZ) {
+         var fZ;
+         const QZ = ZZ.trim(),
+           aZ = null === (fZ = /^\((.*)\)$/.exec(QZ)) || void 0 === fZ ? void 0 : fZ[1];
+         if (void 0 === aZ) return QZ;
+         let sZ = 0;
+         for (const GZ of aZ)
+           if (sZ += "(" === GZ ? 1 : ")" === GZ ? -1 : 0, sZ < 0) return QZ;
+         return aZ.trim()
+       }
+     },
+     10075: (ZZ, fZ, QZ) => {
+       QZ.d(fZ, {
+         b: () => WZ,
+         c: () => SZ
+       });
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L975-L1119` → after: `L441-L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L441-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L441-L459) · [Before (L975-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L975-L1119)

```diff
-               function St(rt) {
-                 var Nt;
-                 if (tt.sources().includes(rt)) return !0;
-                 kt.add(rt);
-                 for (let gt of null != (Nt = tt.inEdges(rt)) ? Nt : [])
-                   if ((gt.v !== Bt.v || gt.w !== Bt.w) && !kt.has(gt.v) && St(gt.v)) return !0;
-                 return !1
-               }
-               return St(rt)
-             }(tt, St.w, St) ? Bt.push(St) : gt(St.w)
-           })), delete kt[Nt])
-         }
-         let Lt = Nt;
-         return rt && "function" == typeof rt.node && (Lt = gt), tt.sources().forEach(Lt), tt.nodes().forEach(Lt), Bt
-       }(tt, null != rt ? rt : null)).forEach((rt => {
-         let Bt = tt.edge(rt);
- ... (129 more removed lines; see GitHub link above)
+       function CZ(ZZ) {
+         return GZ.test(ZZ.split(".").pop())
+       }
+ 
+       function KZ(ZZ, fZ, QZ) {
+         let aZ = 0,
+           sZ = fZ;
+         for (; sZ >= 0 && sZ < ZZ.length; sZ += QZ) {
+           const fZ = ZZ[sZ],
+             GZ = 1 === QZ ? ")]}" : "([{";
+           if ((1 === QZ ? "([{" : ")]}").includes(fZ)) aZ++;
+           else if (GZ.includes(fZ)) {
+             if (0 === aZ) break;
+             aZ--
+           } else if (0 === aZ) {
+             const aZ = 1 === QZ ? ZZ.slice(sZ, sZ + 2) : ZZ.slice(sZ - 1, sZ + 1),
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1122-L1190` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L462-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L462-L463) · [Before (L1122-L1190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1122-L1190)

```diff
-       })), gt
-     }
- 
-     function br(tt, rt) {
-       arguments.length < 2 && (rt = tt.nodes()[0]), mr(tt, {}, 1, rt)
-     }
- 
-     function mr(tt, rt, Bt, kt, St) {
-       let Nt = Bt,
-         gt = tt.node(kt);
-       rt[kt] = !0;
-       let Lt = tt.neighbors(kt);
-       return Lt && Lt.forEach((St => {
-         Object.hasOwn(rt, St) || (Bt = mr(tt, rt, Bt, St, kt))
-       })), gt.low = Nt, gt.lim = Bt++, St ? gt.parent = St : delete gt.parent, Bt
-     }
- ... (53 more removed lines; see GitHub link above)
+         const GZ = (1 === QZ ? ZZ.slice(fZ, sZ) : ZZ.slice(sZ + 1, fZ + 1)).trim();
+         return "" === GZ || GZ.includes("\u2026") || 0 !== aZ ? null : GZ
```

#### 29. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1192-L1216` → after: `L465-L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L465-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L465-L507) · [Before (L1192-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1192-L1216)

```diff
-     };
-     var Cr = Wr;
- 
-     function Vr(tt) {
-       Or(tt)
-     }
-     var Tr = function(tt) {
-       let rt = function(tt) {
-           let rt = {},
-             Bt = 0;
- 
-           function kt(St) {
-             let Nt = Bt;
-             tt.children(St).forEach(kt), rt[St] = {
-               low: Nt,
-               lim: Bt++
- ... (9 more removed lines; see GitHub link above)
+       const vZ = {
+           bigger: "bigger = lasts longer",
+           smaller: "smaller = ends sooner"
+         },
+         uZ = {
+           bigger: "bigger = waits longer",
+           smaller: "smaller = waits less"
+         },
+         qZ = {
+           bigger: "bigger = happens more often",
+           smaller: "smaller = happens less often"
+         },
+         zZ = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+       function hZ(ZZ) {
+         return ZZ.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1218-L1229` → after: `L509-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L509-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L509-L514) · [Before (L1218-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1218-L1229)

```diff
-             let St, Nt = [],
-               gt = [],
-               Lt = Math.min(rt[Bt].low, rt[kt].low),
-               Yt = Math.max(rt[Bt].lim, rt[kt].lim);
-             St = Bt;
-             do {
-               St = tt.parent(St), Nt.push(St)
-             } while (St && (rt[St].low > Lt || Yt > rt[St].lim));
-             let Dt = St,
-               dt = kt;
-             for (;
-               (dt = tt.parent(dt)) !== Dt;) gt.push(dt);
+             var sZ, GZ;
+             if (null === fZ || ! function(ZZ) {
+                 const fZ = hZ(ZZ);
+                 return fZ.includes("void") || fZ.includes("height") || "y" === fZ.at(-1) && fZ.some((ZZ => cZ.test(ZZ)))
+               }(ZZ) || !JZ.test(fZ)) return null;
+             const [pZ, yZ] = aZ ? ["sooner", "later"] : ["later", "sooner"], rZ = null !== QZ && /^-?\d+(?:\.\d+)?$/.test(QZ.trim()) ? Number(QZ) : null, NZ = null !== (sZ = null === QZ || void 0 === QZ || null === (GZ = QZ.trim().split(".")[1]) || void 0 === GZ ? void 0 : GZ.len … [truncated]
```

#### 31. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1231-L1232` → after: `L516-L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L516-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L516-L518) · [Before (L1231-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1231-L1232)

```diff
-               path: Nt.concat(gt.reverse()),
-               lca: Dt
+               bigger: `higher = players are caught ${pZ}`,
+               smaller: `lower = players are caught ${yZ}`,
+               example: IZ
```

#### 32. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1234-L1248` → after: `L520-L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L520-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L520-L529) · [Before (L1234-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1234-L1248)

```diff
-           }(tt, rt, St.v, St.w),
-           gt = Nt.path,
-           Lt = Nt.lca,
-           Yt = 0,
-           Dt = gt[Yt],
-           dt = !0;
-         for (; Bt !== St.w;) {
-           if (kt = tt.node(Bt), dt) {
-             for (;
-               (Dt = gt[Yt]) !== Lt && tt.node(Dt).maxRank < kt.rank;) Yt++;
-             Dt === Lt && (dt = !1)
-           }
-           if (!dt) {
-             for (; Yt < gt.length - 1 && tt.node(gt[Yt + 1]).minRank <= kt.rank;) Yt++;
-             Dt = gt[Yt]
+           }(ZZ, sZ, GZ, QZ !== pZ);
+         var NZ;
+         return null === rZ ? QZ && null !== sZ && zZ.test(sZ) ? {
+           hint: yZ,
+           ...qZ
+         } : {
+           hint: yZ,
+           ...null !== (NZ = oZ(ZZ)) && void 0 !== NZ ? NZ : {
+             bigger: null,
+             smaller: null
```

#### 33. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1250` → after: `L531-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L531-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L531-L534) · [Before (L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1250)

```diff
-           void 0 !== Dt && tt.setParent(Bt, Dt), Bt = tt.successors(Bt)[0]
+         } : {
+           hint: `${yZ}: ${rZ.bigger}${rZ.example}`,
+           bigger: rZ.bigger,
+           smaller: rZ.smaller
```

#### 34. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1252-L1253` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L536) · [Before (L1252-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1252-L1253)

```diff
-       }))
-     };
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1255-L1258` → after: `L538-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L538-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L538-L570) · [Before (L1255-L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1255-L1258)

```diff
-     function ur(tt) {
-       let rt = qt(tt, "root", {}, "_root"),
-         Bt = function(tt) {
-           let rt = {};
+       function AZ(ZZ, fZ) {
+         const QZ = (0, aZ.e)(ZZ);
+         if (function(ZZ, fZ) {
+             const QZ = new RegExp(`^\\s*${(0,aZ.e)(ZZ)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...fZ.matchAll(/\bsetTimeout\s*\(/g)].some((ZZ => {
+               const aZ = function(ZZ, fZ) {
+                 let QZ = 0,
+                   aZ = null,
+                   sZ = -1;
+                 for (let GZ = fZ; GZ < ZZ.length; GZ++) {
+                   const fZ = ZZ[GZ];
+                   if (null !== aZ) "\\" === fZ ? GZ++ : fZ === aZ && (aZ = null);
+                   else if ('"' === fZ || "'" === fZ || "`" === fZ) aZ = fZ;
+                   else if ("([{".includes(fZ)) QZ++;
+                   else if (")]}".includes(fZ)) {
+                     if (0 === QZ) return -1 === sZ ? null : ZZ.slice(sZ + 1, GZ);
+ ... (17 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1260-L1288` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L572) · [Before (L1260-L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1260-L1288)

```diff
-           function Bt(kt, St) {
-             let Nt = tt.children(kt);
-             Nt && Nt.length && Nt.forEach((tt => Bt(tt, St + 1))), rt[kt] = St
-           }
-           return tt.children(Sr).forEach((tt => Bt(tt, 1))), rt
-         }(tt),
-         kt = Object.values(Bt),
-         St = vt(Math.max, kt) - 1,
-         Nt = 2 * St + 1;
-       tt.graph().nestingRoot = rt, tt.edges().forEach((rt => tt.edge(rt).minlen *= Nt));
-       let gt = function(tt) {
-         return tt.edges().reduce(((rt, Bt) => rt + tt.edge(Bt).weight), 0)
-       }(tt) + 1;
-       tt.children(Sr).forEach((kt => {
-         Jr(tt, rt, Nt, gt, St, Bt, kt)
-       })), tt.graph().nodeRankFactor = Nt
- ... (13 more removed lines; see GitHub link above)
+       function WZ(ZZ, fZ) {
```

#### 37. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1290-L1448` → after: `L574-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L574-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L574-L587) · [Before (L1290-L1448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1290-L1448)

```diff
-         Jr(tt, rt, Bt, kt, St, Nt, Lt);
-         let xt = tt.node(Lt),
-           nt = xt.borderTop ? xt.borderTop : Lt,
-           Ut = xt.borderBottom ? xt.borderBottom : Lt,
-           Mt = xt.borderTop ? kt : 2 * kt,
-           it = nt !== Ut ? 1 : St - (null != (Yt = Nt[gt]) ? Yt : 0) + 1;
-         tt.setEdge(Dt, nt, {
-           weight: Mt,
-           minlen: it,
-           nestingEdge: !0
-         }), tt.setEdge(Ut, dt, {
-           weight: Mt,
-           minlen: it,
-           nestingEdge: !0
-         })
-       })), tt.parent(gt) || tt.setEdge(rt, Dt, {
- ... (143 more removed lines; see GitHub link above)
+         return null !== (QZ = function(ZZ, fZ, QZ) {
+           const GZ = `${(0,aZ.e)(ZZ)}(?![\\w$])`,
+             gZ = ZZ => (0, sZ.h)(ZZ, new RegExp(GZ), sZ.o).length > 0;
+           for (const aZ of (0, sZ.h)(fZ, new RegExp(GZ, "g"), sZ.o)) {
+             const GZ = fZ.slice(0, aZ.index),
+               vZ = fZ.slice(aZ.index + ZZ.length),
+               uZ = (0, sZ.h)(GZ, pZ, (0, sZ.k)("<>=!"))[0];
+             if (void 0 !== uZ && rZ.test(vZ)) {
+               const aZ = uZ[1],
+                 sZ = KZ(fZ, GZ.length - uZ[0].length - 1, -1);
+               if (null !== sZ && !gZ(sZ)) {
+                 const fZ = aZ.startsWith(">") && CZ(ZZ) && IZ.test(sZ);
+                 return bZ(ZZ, `${sZ} ${aZ} ${ZZ}`, aZ.startsWith("<"), fZ, sZ, QZ, nZ.test(vZ))
+               }
```

#### 38. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1450-L1454` → after: `L589-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L589-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L589-L593) · [Before (L1450-L1454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1450-L1454)

```diff
-           }
- 
-           function kt(rt) {
-             return Bt => {
-               Bt.in.push(rt), 0 === --Bt.indegree && tt.push(Bt)
+             const qZ = yZ.exec(vZ);
+             if (null !== qZ && NZ.test(GZ)) {
+               const sZ = qZ[1],
+                 GZ = KZ(fZ, aZ.index + ZZ.length + qZ[0].length, 1);
+               if (null !== GZ && !gZ(GZ)) return bZ(ZZ, `${ZZ} ${sZ} ${GZ}`, sZ.startsWith(">"), !1, GZ, QZ, nZ.test(vZ))
```

#### 39. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1457-L1501` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L596-L597) · [Before (L1457-L1501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1457-L1501)

```diff
-           for (; tt.length;) {
-             let St = tt.pop();
-             rt.push(St), St.in.reverse().forEach(Bt(St)), St.out.forEach(kt(St))
-           }
-           return rt.filter((tt => !tt.merged)).map((tt => Br(tt, ["vs", "i", "barycenter", "weight"])))
-         }(Object.values(Bt).filter((tt => !tt.indegree)))
-     }
- 
-     function Er(tt, rt, Bt, kt, St) {
-       let Nt = {},
-         gt = null,
-         Lt = null,
-         Yt = St;
-       "boolean" == typeof rt ? (Yt = rt, Nt = {}) : rt && (Nt = rt, gt = null != Bt ? Bt : null, Lt = null != kt ? kt : null);
-       let Dt = function(tt, rt) {
-           let Bt = {
- ... (29 more removed lines; see GitHub link above)
+           return null
+         }(ZZ, fZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== QZ ? QZ : AZ(ZZ, fZ)
```

#### 40. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1503-L1562` → after: `L599-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L599-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L599-L651) · [Before (L1503-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1503-L1562)

```diff
-       it = tB(nt, xt, it), dt.forEach((tt => {
-         it += tt.vs.length, nt.push(tt.vs), Ut += tt.barycenter * tt.weight, Mt += tt.weight, it = tB(nt, xt, it)
-       }));
-       let Wt = {
-         vs: nt.flat(1)
-       };
-       return Mt && (Wt.barycenter = Ut / Mt, Wt.weight = Mt), Wt
-     }
- 
-     function tB(tt, rt, Bt) {
-       let kt;
-       for (; rt.length && (kt = rt[rt.length - 1]).i <= Bt;) rt.pop(), tt.push(kt.vs), Bt++;
-       return Bt
-     }
- 
-     function rB(tt, rt, Bt, kt, St) {
- ... (44 more removed lines; see GitHub link above)
+ 
+       function SZ(ZZ, fZ) {
+         var QZ, aZ;
+         return null !== (QZ = null === (aZ = WZ(ZZ, fZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === aZ ? void 0 : aZ.hint) && void 0 !== QZ ? QZ : null
+       }
+     },
+     10066: (ZZ, fZ, QZ) => {
+         QZ.d(fZ, {
+           A: () => cZ,
+           D: () => wZ,
+           H: () => iZ,
+           K: () => uZ,
+           L: () => qZ,
+           O: () => OZ,
+           S: () => hZ,
+           d: () => vZ,
+ ... (37 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1564-L1595` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L653-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L653-L655) · [Before (L1564-L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1564-L1595)

```diff
-       }));
-       let Ot = Rr(ht, Bt);
-       ! function(tt, rt) {
-         tt.forEach((tt => {
-           tt.vs = tt.vs.flatMap((tt => rt[tt] ? rt[tt].vs : tt))
-         }))
-       }(Ot, wt);
-       let jt = {},
-         Pt = !1;
-       for (let bt = 0; bt < Ot.length; bt++)
-         for (let rt = bt + 1; rt < Ot.length; rt++)
-           if (Ot[bt] && Ot[rt] && null != (Nt = Ot[bt]) && Nt.barycenter && null != (gt = Ot[rt]) && gt.barycenter && (null == (Lt = Ot[bt]) ? void 0 : Lt.barycenter) === Ot[rt].barycenter) {
-             let Bt = null != (Dt = null == (Yt = Ot[bt]) ? void 0 : Yt.vs[0]) ? Dt : "",
-               kt = null != (xt = null == (dt = Ot[rt]) ? void 0 : dt.vs[0]) ? xt : "",
-               St = tt.node(Bt),
-               Nt = tt.node(kt);
- ... (16 more removed lines; see GitHub link above)
+ 
+         function uZ(ZZ) {
+           return `game-text-${ZZ}`
```

#### 42. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1597-L1639` → after: `L657-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L657-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L657-L661) · [Before (L1597-L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1597-L1639)

```diff
-       }
-       return Object.defineProperty(ct, "result", {
-         value: ct,
-         enumerable: !1,
-         configurable: !0,
-         writable: !0
-       }), Object.defineProperty(ct, "usedBias", {
-         value: Pt,
-         enumerable: !1,
-         configurable: !0,
-         writable: !0
-       }), ct
-     }
- 
-     function BB(tt, rt, Bt, kt) {
-       kt || (kt = tt.nodes());
- ... (27 more removed lines; see GitHub link above)
+ 
+         function qZ() {
+           return Array.from({
+             length: 6
+           }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
```

#### 43. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1641-L1661` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L663) · [Before (L1641-L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1641-L1661)

```diff
-       })), Nt
-     }
- 
-     function kB(tt) {
-       let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       if ("function" == typeof rt.customOrder) return void rt.customOrder(tt, kB);
-       let kt = It(tt),
-         St = SB(tt, rr(1, kt + 1), "inEdges"),
-         Nt = SB(tt, rr(kt - 1, -1, -1), "outEdges"),
-         gt = vr(tt, Bt);
-       if (gB(tt, gt), rt.disableOptimalOrderHeuristic) return;
-       let Lt, Yt = Number.POSITIVE_INFINITY,
-         Dt = rt.constraints || [];
-       for (let dt = 0, xt = 0; xt < 4; ++dt, ++xt) {
-         NB(dt % 2 ? St : Nt, dt % 4 >= 2, Dt, Bt), gt = ot(tt);
- ... (5 more removed lines; see GitHub link above)
+         const zZ = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;
```

#### 44. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1663-L1695` → after: `L665-L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L665-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L665-L690) · [Before (L1663-L1695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1663-L1695)

```diff
-     function SB(tt, rt, Bt) {
-       let kt = new Map,
-         St = (tt, rt) => {
-           kt.has(tt) || kt.set(tt, []), kt.get(tt).push(rt)
-         };
-       for (let Nt of tt.nodes()) {
-         let rt = tt.node(Nt);
-         if ("number" == typeof rt.rank && St(rt.rank, Nt), "number" == typeof rt.minRank && "number" == typeof rt.maxRank)
-           for (let tt = rt.minRank; tt <= rt.maxRank; tt++) tt !== rt.rank && St(tt, Nt)
-       }
-       return rt.map((function(rt) {
-         return BB(tt, rt, Bt, kt.get(rt) || [])
-       }))
-     }
- 
-     function NB(tt, rt, Bt, kt) {
- ... (17 more removed lines; see GitHub link above)
+         function hZ(ZZ, fZ) {
+           let QZ = fZ;
+           for (let aZ = ""; QZ !== aZ;) aZ = QZ, QZ = QZ.replace(zZ, "");
+           return `<${ZZ}>\n${QZ}\n</${ZZ}>`
+         }
+         const oZ = {
+             sources: .08,
+             events: .38,
+             codeOnlyEvents: .08,
+             callbacks: .15,
+             playerText: .17,
+             constants: .1,
+             notes: .04
+           },
+           nZ = .15,
+           JZ = 100,
+ ... (10 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1697-L1740` → after: `L692-L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L692-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L692-L712) · [Before (L1697-L1740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1697-L1740)

```diff
-             }))
-           }(tt, Nt, Lt.vs)
-       }))
-     }
- 
-     function gB(tt, rt) {
-       Object.values(rt).forEach((rt => rt.forEach(((rt, Bt) => tt.node(rt).order = Bt))))
-     }
- 
-     function LB(tt, rt, Bt) {
-       if (rt > Bt) {
-         let tt = rt;
-         rt = Bt, Bt = tt
-       }
-       let kt = tt[rt];
-       kt || (tt[rt] = kt = {}), kt[Bt] = !0
- ... (28 more removed lines; see GitHub link above)
+               `;var sZ}))}const AZ=/[<>*/%+]|-\s*[\w(]|[!=]==?/,WZ=.2;function SZ(ZZ){return ZZ>=1e3?Math.round(ZZ/100)/10+"k":String(ZZ)}function LZ(ZZ,fZ){return ZZ.length>fZ?`
+               $ {
+                 NZ(ZZ, fZ - 2)
+               }
+               \u2026.
+               `:ZZ}function eZ(ZZ,fZ,QZ){const aZ=[];let sZ=0;for(const[GZ,pZ]of ZZ.entries()){const yZ=ZZ.length-GZ-1,rZ=yZ>0?QZ(yZ).length+1:0;if(sZ+pZ.length+1+rZ>fZ){const sZ=ZZ.length-GZ;return 0===aZ.length&&QZ(sZ).length>fZ?[]:[...aZ,QZ(sZ)]}aZ.push(pZ),sZ+=pZ.length+1}ret … [truncated]
+               $ {
+                 ZZ
+               }($ {
+                 QZ.join(", ")
+               })`}function iZ(ZZ,fZ){let QZ=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const aZ=new Map(ZZ.callbacks.map((ZZ=>{let{name:fZ,params:QZ}=ZZ;return[fZ,QZ]}))),sZ=[...fZ,...aZ.keys()].join(" "),GZ=XZ.filter((ZZ=>{let{callback:fZ,pattern:GZ,isOnlyDefined:pZ … [truncated]
+                 1 === sZ.length ? "" : "s"
+               }
+               $ {
+                 sZ.join(", ")
+               }
+ ... (5 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1742-L1747` → after: `L714-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L714-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L714-L715) · [Before (L1742-L1747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1742-L1747)

```diff
-                 if (gt && (Dt += Bt ? gt : -gt), gt = void 0, Dt += (Lt.dummy ? rt : tt) / 2, Dt += (Yt.dummy ? rt : tt) / 2, Dt += Yt.width / 2, Object.hasOwn(Yt, "labelpos")) switch (Yt.labelpos.toLowerCase()) {
-                   case "l":
-                     gt = Yt.width / 2;
-                     break;
-                   case "r":
-                     gt = -Yt.width / 2
+                 $ {
+                   GZ || pZ ? "" : ", not in my code yet"
```

#### 47. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1749` → after: `L717-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L717-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L717-L748) · [Before (L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1749)

```diff
-                 return gt && (Dt += Bt ? gt : -gt), Dt
+                 $ {
+                   NZ
+                 })`})),rZ=QZ?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
+               Code goes in the callback
+               for what it does, naming its parameters as here: $ {
+                 yZ.join(", ")
+               }.$ {
+                 rZ
+               }
+               Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id,  … [truncated]
+               t parse / ;
+ 
+               function PZ(ZZ) {
+                 return ZZ.omitted.some((ZZ => HZ.test(ZZ)))
+               }
+               const UZ = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), kZ = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, VZ = /snapshot|balance|heartbeat|periodic|autosave/i;
+ ... (16 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1751-L1761` → after: `L750-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L750-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L750-L789) · [Before (L1751-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1751-L1761)

```diff
-             }(Nt.nodesep, Nt.edgesep, kt);
-           return rt.forEach((rt => {
-             let kt;
-             rt.forEach((rt => {
-               let Nt = Bt[rt];
-               if (void 0 !== Nt) {
-                 if (St.setNode(Nt), void 0 !== kt) {
-                   let Lt = Bt[kt];
-                   if (void 0 !== Lt) {
-                     let Bt = St.edge(Lt, Nt);
-                     St.setEdge(Lt, Nt, Math.max(gt(tt, rt, kt), Bt || 0))
+ 
+               function OZ(ZZ, fZ, QZ) {
+                 var sZ;
+                 let pZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fZ.length;
+                 const yZ = ZZ => Math.floor(QZ * oZ[ZZ]),
+                   rZ = [],
+                   NZ = ZZ.sources.map((ZZ => `${ZZ.name} (${SZ(ZZ.chars)} characters)`)),
+                   IZ = `Code: ${SZ(ZZ.totalChars)} characters, ${ZZ.codeBlockCount} code block${1===ZZ.codeBlockCount?"":"s"}, ${ZZ.style}. Largest: ${NZ.join(", ")}.`;
+                 rZ.push(LZ(IZ, yZ("sources")));
+                 const CZ = new Map;
+                 for (const aZ of ZZ.events) {
+                   var KZ;
+                   const ZZ = aZ.isLiteralType ? aZ.eventType : `(${aZ.eventType})`;
+                   CZ.set(ZZ, [...null !== (KZ = CZ.get(ZZ)) && void 0 !== KZ ? KZ : [], aZ])
+                 }
+                 const vZ = new Map([...CZ].map((ZZ => {
+ ... (24 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1764` → after: `L798-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L798-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L798-L964) · [Before (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1764)

```diff
-                 kt = rt
+                 if (ZZ.analyticsHelpers.length > 0 && rZ.push(`My code sends events through its own function${1===ZZ.analyticsHelpers.length?"":"s"} ${ZZ.analyticsHelpers.join(", ")}.`), rZ.push(ZZ.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : " … [truncated]
+                   const fZ = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${ZZ.callbacks.map((ZZ=>{const fZ=[MZ.get(ZZ.name),ZZ.chars>0?`${SZ(ZZ.chars)} characters`:void 0].filter((ZZ=>void 0!==ZZ)),QZ=tZ(ZZ.name,ZZ.params);return  … [truncated]
+                   rZ.push(LZ(fZ, yZ("callbacks")))
+                 } else rZ.push("My code defines no game callbacks.");
+                 const dZ = null !== (sZ = ZZ.messages) && void 0 !== sZ ? sZ : [];
+                 let EZ = yZ("playerText");
+                 if (dZ.length > 0) {
+                   const ZZ = [`${cZ} players, with where and its current line if known:`, ...eZ(bZ(dZ), Math.floor(QZ * nZ), (ZZ => `- and ${ZZ} more`))];
+                   rZ.push(...ZZ), EZ -= ZZ.join("\n").length + 1
+                 }
+                 const iZ = dZ.map((ZZ => {
+                     let {
+                       text: fZ
+                     } = ZZ;
+                     return fZ.toLowerCase()
+                   })),
+ ... (151 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1771-L1826` → after: `L967-L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L967-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L967-L978) · [Before (L1771-L1826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1771-L1826)

```diff
-       function Yt(tt, rt) {
-         let Bt = gt.nodes().slice(),
-           kt = {},
-           St = Bt.pop();
-         for (; St;) {
-           if (kt[St]) tt(St);
-           else {
-             kt[St] = !0, Bt.push(St);
-             for (let tt of rt(St)) Bt.push(tt)
-           }
-           St = Bt.pop()
-         }
-       }
-       return Yt((function(tt) {
-         let rt = gt.inEdges(tt);
-         Nt[tt] = rt ? rt.reduce(((tt, rt) => {
- ... (40 more removed lines; see GitHub link above)
+               function yZ(ZZ) {
+                 const fZ = ZZ.lastIndexOf(".");
+                 return -1 === fZ ? null : {
+                   object: ZZ.slice(0, fZ),
+                   key: ZZ.slice(fZ + 1)
+                 }
+               }
+ 
+               function rZ(ZZ) {
+                 const fZ = new Map;
+                 for (const {
+                     name: GZ
```

#### 51. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1828-L1852` → after: `L980-L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L980-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L980-L985) · [Before (L1828-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1828-L1852)

```diff
-                 }(tt, rt),
-                 dt = Dt ? tt.node(Dt).order : gt;
-               (Dt || rt === Lt) && (kt.slice(Nt, Yt + 1).forEach((rt => {
-                 let kt = tt.predecessors(rt);
-                 kt && kt.forEach((kt => {
-                   let Nt = tt.node(kt),
-                     gt = Nt.order;
-                   (gt < St || dt < gt) && (!Nt.dummy || !tt.node(rt).dummy) && LB(Bt, kt, rt)
-                 }))
-               })), Nt = Yt + 1, St = dt)
-             })), kt
-           })), Bt
-         }(tt, kt), function(tt, rt) {
-           let Bt = {};
- 
-           function kt(rt, kt, St, Nt, gt) {
- ... (9 more removed lines; see GitHub link above)
+                   of ZZ) {
+                   var QZ, aZ, sZ;
+                   const ZZ = null !== (QZ = null === (aZ = yZ(GZ)) || void 0 === aZ ? void 0 : aZ.key) && void 0 !== QZ ? QZ : GZ;
+                   fZ.set(ZZ, (null !== (sZ = fZ.get(ZZ)) && void 0 !== sZ ? sZ : 0) + 1)
+                 }
+                 return fZ
```

#### 52. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1854-L1866` → after: `L987-L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L987-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L987-L1033) · [Before (L1854-L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1854-L1866)

```diff
-             }))
-           }
-           return rt.length && rt.reduce((function(rt, Bt) {
-             let St = -1,
-               Nt = -1,
-               gt = 0;
-             return Bt.forEach(((Lt, Yt) => {
-               if ("border" === tt.node(Lt).dummy) {
-                 let rt = tt.predecessors(Lt);
-                 if (rt && rt.length) {
-                   let Lt = rt[0];
-                   if (void 0 === Lt) return;
-                   Nt = tt.node(Lt).order, kt(Bt, gt, Yt, St, Nt), gt = Yt, St = Nt
+ 
+               function NZ(ZZ, fZ) {
+                 var QZ;
+                 const aZ = null === (QZ = yZ(ZZ)) || void 0 === QZ ? void 0 : QZ.key;
+                 return void 0 !== aZ && 1 === fZ.get(aZ) ? aZ : null
+               }
+ 
+               function gZ(ZZ) {
+                 const fZ = ZZ.trim();
+                 return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(fZ) ? Number(fZ.replace(/_/g, "")) : null
+               }
+ 
+               function IZ(ZZ) {
+                 const {
+                   name: fZ,
+                   value: QZ,
+ ... (31 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1869-L1915` → after: `L1036-L1086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L1036-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L1036-L1086) · [Before (L1869-L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L1869-L1915)

```diff
-               kt(Bt, gt, Bt.length, Nt, rt.length)
-             })), Bt
-           })), Bt
-         }(tt, kt)),
-         Nt = {};
-       ["u", "d"].forEach((gt => {
-         Bt = "u" === gt ? kt : Object.values(kt).reverse(), ["l", "r"].forEach((kt => {
-           "r" === kt && (Bt = Bt.map((tt => Object.values(tt).reverse())));
-           let Lt = function(tt, rt, Bt, kt, St) {
-               let Nt = {},
-                 gt = {},
-                 Lt = {};
-               return rt.forEach((tt => {
-                 tt.forEach(((tt, rt) => {
-                   Nt[tt] = tt, gt[tt] = tt, Lt[tt] = rt
-                 }))
- ... (31 more removed lines; see GitHub link above)
+               const zZ = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
+                 hZ = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
+                 oZ = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
+                 nZ = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
+                 JZ = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;
+ 
+               function cZ(ZZ, fZ, QZ, aZ) {
+                 var sZ, GZ, pZ;
+                 let rZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+                 const NZ = ZZ.split("\n").filter((ZZ => "" !== ZZ.trim())),
+                   gZ = 1 === NZ.length ? NZ[0].trim() : "",
+                   IZ = gZ.length > uZ ? null : vZ.exec(gZ);
+                 if (null === IZ) return {
+                   code: ZZ,
+                   where: fZ
+                 };
+ ... (35 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L2450-L2600` → after: `L1089-L1193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR1089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L1089-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/168.js#L1089-L1193) · [Before (L2450-L2600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/168.js#L2450-L2600)

```diff
-         function Yt(tt) {
-           let Nt = tt.x,
-             gt = tt.y,
-             Lt = tt.width,
-             Yt = tt.height;
-           rt = Math.min(rt, Nt - Lt / 2), Bt = Math.max(Bt, Nt + Lt / 2), kt = Math.min(kt, gt - Yt / 2), St = Math.max(St, gt + Yt / 2)
-         }
-         tt.nodes().forEach((rt => Yt(tt.node(rt)))), tt.edges().forEach((rt => {
-           let Bt = tt.edge(rt);
-           Object.hasOwn(Bt, "x") && Yt(Bt)
-         })), rt -= gt, kt -= Lt, tt.nodes().forEach((Bt => {
-           let St = tt.node(Bt);
-           St.x -= rt, St.y -= kt
-         })), tt.edges().forEach((Bt => {
-           let St = tt.edge(Bt);
-           St.points.forEach((tt => {
- ... (135 more removed lines; see GitHub link above)
+               function bZ(ZZ, fZ) {
+                 return ZZ === fZ || fZ.startsWith(`${ZZ}.`)
+               }
+             }, 10036: (ZZ, fZ, QZ) => {
+               QZ.d(fZ, {
+                 A: () => cZ,
+                 B: () => qZ,
+                 E: () => oZ,
+                 G: () => JZ,
+                 H: () => hZ,
+                 K: () => IZ,
+                 N: () => NZ,
+                 Q: () => KZ,
+                 b: () => vZ,
+                 d: () => yZ,
+                 e: () => pZ,
+ ... (89 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L1193` → after: `L4-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/169.js#L4-L189) · [Before (L4-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/169.js#L4-L1193)

```diff
-     9811: (tt, rt, Bt) => {
-       Bt.d(rt, {
-         b: () => Ct,
-         d: () => Dt,
-         g: () => nt,
-         h: () => Pt,
-         k: () => At,
-         o: () => ft,
-         s: () => xt,
-         u: () => Yt,
-         v: () => it,
-         y: () => yt
-       });
-       var kt = Bt(9772),
-         St = Bt(9816);
-       const Nt = {
- ... (1174 more removed lines; see GitHub link above)
+   10057: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => aZ
+     });
+     const aZ = {
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+ ... (170 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4-L1074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/170.js#L4-L1074) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   9799: (tt, rt, Bt) => {
+   11001: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => pZ,
+       f: () => yZ
+     });
+     var aZ = QZ(116);
+     const sZ = "AW-16469618203",
+       GZ = !(0, aZ.isMobileApp)();
+ 
+     function pZ() {
+       GZ && window.gtag("config", sZ)
+     }
+ 
+     function yZ() {
+       GZ && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${sZ}/ipUBCJKWoJUZEJvcqa09`
+ ... (1055 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L8-L184` → after: `L1078-L1082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1078-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/170.js#L1078-L1082) · [Before (L8-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/170.js#L8-L184)

```diff
-     const kt = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (161 more removed lines; see GitHub link above)
+     var aZ = QZ(143);
+ 
+     function sZ(ZZ) {
+       var fZ, QZ;
+       return null !== (fZ = null === (QZ = (0, aZ.r)(ZZ)) || void 0 === QZ ? void 0 : QZ.defaultListedVariation) && void 0 !== fZ ? fZ : ZZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L4)

```diff
-   10751: (tt, rt, Bt) => {
+   10131: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L6-L8) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L6-L7)

```diff
-       b: () => gt,
-       e: () => Lt
+       d: () => pZ,
+       e: () => sZ,
+       g: () => GZ
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L9-L14` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L10-L14) · [Before (L9-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L9-L14)

```diff
-     var kt = Bt(112);
-     const St = "AW-16469618203",
-       Nt = !(0, kt.isMobileApp)();
- 
-     function gt() {
-       Nt && window.gtag("config", St)
+     var aZ = QZ(1149);
+     class sZ extends Error {
+       constructor(ZZ) {
+         super("The game server didn't answer in time"), this.leg = ZZ, this.name = "SeatRequestTimedOut"
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L16-L20` → after: `L16-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L16-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L16-L64) · [Before (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L16-L20)

```diff
- 
-     function Lt() {
-       Nt && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${St}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+     const GZ = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+       add() {
+         this.count++;
+         for (const ZZ of this.waiting) ZZ()
+       }
+       remove() {
+         this.count--
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L23` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L67) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L23)

```diff
-   42306: (tt, rt, Bt) => {
+   42048: (ZZ, fZ, QZ) => {
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L25-L26` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L69-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L69-L70) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L25-L26)

```diff
-       c: () => Nt,
-       g: () => gt,
+       e: () => aZ,
+       f: () => sZ,
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L29-L34` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L73-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L73-L74) · [Before (L29-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L29-L34)

```diff
-     let kt = !1;
-     const St = [];
- 
-     function Nt() {
-       return kt
-     }
+     const aZ = 1024,
+       sZ = 1024 * aZ;
```

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L37-L44` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L77) · [Before (L37-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L37-L44)

```diff
-       if (kt === tt) return !1;
-       kt = tt;
-       for (const rt of St) rt();
-       return !0
-     }
- 
-     function Lt(tt) {
-       St.push(tt)
+       return (ZZ / sZ).toFixed(1)
```

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L47` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L80) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L47)

```diff
-   42297: (tt, rt, Bt) => {
+   42326: (ZZ, fZ, QZ) => {
```

#### 10. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L50-L51` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L84-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L84-L87) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L50-L51)

```diff
-       h: () => gt,
-       l: () => Yt
+       f: () => yZ,
+       j: () => pZ,
+       k: () => NZ,
+       o: () => gZ
```

#### 11. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L53-L55` → after: `L89-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L89-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L89-L99) · [Before (L53-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L53-L55)

```diff
-     var kt = Bt(42299);
-     let St = 0;
-     const Nt = new Set;
+     var aZ = QZ(913);
+     const sZ = 32 * QZ(42048).f,
+       GZ = 6144,
+       pZ = 4608,
+       yZ = 512,
+       rZ = function() {
+         const ZZ = CZ(aZ.h.maxChunkHorizAddDistance + 1, aZ.h.maxChunkVertAddDistance + 1);
+         let fZ = ZZ;
+         for (; IZ(fZ) < ZZ;) fZ++;
+         return fZ
+       }();
```

#### 12. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L58-L68` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L102) · [Before (L58-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L58-L68)

```diff
-       St++;
-       const rt = (0, kt.f)(),
-         Bt = () => {
-           if (rt(), St--, 0 === St)
-             for (const tt of [...Nt]) tt()
-         };
-       return tt.then(Bt, Bt), tt
-     }
- 
-     function Lt() {
-       return St > 0
+       return Math.floor(sZ * ZZ / GZ)
```

#### 13. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L72-L79` → after: `L106-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L106-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L106-L114) · [Before (L72-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L72-L79)

```diff
-       return new Promise((rt => {
-         let Bt = !1;
-         const kt = () => {
-             Bt || (Bt = !0, clearTimeout(gt), Nt.delete(kt), setTimeout(rt, 0))
-           },
-           gt = setTimeout(kt, tt);
-         0 !== St ? Nt.add(kt) : kt()
-       }))
+       const fZ = IZ(ZZ);
+       let QZ = aZ.h.maxChunkHorizAddDistance,
+         sZ = aZ.h.maxChunkVertAddDistance;
+       if (CZ(QZ + 1, sZ + 1) <= fZ) return null;
+       for (; CZ(QZ + 1, sZ + 1) > fZ && (QZ > 0 || sZ > 0);) QZ > sZ ? QZ-- : sZ--;
+       return {
+         horizontal: QZ,
+         vertical: sZ
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L90-L91` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L118) · [Before (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L90-L91)

```diff
-       var rt;
-       return !0 !== (null === tt || void 0 === tt ? void 0 : tt.saveData) && !/2g$/.test(null !== (rt = null === tt || void 0 === tt ? void 0 : tt.effectiveType) && void 0 !== rt ? rt : "")
+       return ZZ - Math.floor(ZZ / 6)
```

#### 15. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L94-L95` → after: `L121-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L121-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L121-L128) · [Before (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L94-L95)

```diff
-     function Nt() {
-       return St(navigator.connection)
+     function CZ(ZZ, fZ) {
+       const QZ = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && fZ >= 2 && ZZ >= 2.5,
+         aZ = Math.max(ZZ, fZ);
+       let sZ = 0;
+       for (let GZ = -aZ; GZ <= aZ; GZ++)
+         for (let pZ = -aZ; pZ <= aZ; pZ++)
+           for (let yZ = -aZ; yZ <= aZ; yZ++) KZ(ZZ, fZ, GZ, QZ && 1 === Math.abs(pZ) ? 0 : pZ, yZ) && sZ++;
+       return sZ
```

#### 16. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L98-L101` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L131-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L131-L133) · [Before (L98-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L98-L101)

```diff
-     function gt(tt) {
-       return function(tt, rt, Bt) {
-         return void 0 !== tt && St(tt) && "cellular" !== tt.type && (Bt || void 0 !== rt && rt > 0 && rt <= kt)
-       }(navigator.connection, navigator.hardwareConcurrency, tt)
+     function KZ(ZZ, fZ, QZ, aZ, sZ) {
+       const GZ = QZ * QZ + sZ * sZ;
+       return ZZ === fZ ? GZ + aZ * aZ <= ZZ * ZZ : ZZ > fZ ? Math.abs(aZ) <= fZ && GZ + aZ * aZ <= ZZ * ZZ : GZ <= ZZ * ZZ && GZ + aZ * aZ <= fZ * fZ
```

#### 17. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L104-L111` → after: `L136-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L136-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L136-L142) · [Before (L104-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L104-L111)

```diff
-   42269: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       loadCharacterCustomisationUI: () => Vr,
-       loadCharacterPreview: () => Tr,
-       loadGameAheadOfCode: () => Cr,
-       matchmakeAndPlay: () => qr,
-       matchmakeForAhead: () => Lr,
-       setUpGame: () => ur
+   42338: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => SZ,
+       j: () => cZ,
+       n: () => oZ,
+       q: () => AZ,
+       s: () => KZ
```

#### 18. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L113-L238` → after: `L144-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L144-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L144-L152) · [Before (L113-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L113-L238)

```diff
-     var kt = Bt(1501),
-       St = Bt(459),
-       Nt = Bt(13),
-       gt = Bt(7400),
-       Lt = Bt(42275),
-       Yt = Bt(992),
-       Dt = Bt(2115),
-       dt = Bt(6014),
-       xt = Bt(6002),
-       nt = Bt(42281),
-       Ut = Bt(5990),
-       Mt = Bt(6027);
-     var it = Bt(112),
-       Wt = Bt(31),
-       ft = Bt(10657);
-     const Kt = "shaderPackListingCheckedAt",
- ... (110 more removed lines; see GitHub link above)
+     var aZ = QZ(42048),
+       sZ = QZ(42326);
+     const GZ = 64 * aZ.e,
+       pZ = 40 * aZ.f,
+       yZ = 36 * aZ.f,
+       rZ = 20 * aZ.f,
+       NZ = 2 * aZ.f,
+       gZ = 5 * aZ.f,
+       IZ = 3 * aZ.f;
```

#### 19. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L241-L257` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L155) · [Before (L241-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L241-L257)

```diff
-       null !== tt && Tt.c.afterAliasJoinLeft(performance.now() - tt)
-     }
- 
-     function kr() {
-       return kt.b.errorWithCode("Left the game while it loaded", St.n.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         PB: !0
-       })
-     }
- 
-     function Sr(tt, rt, Bt, kt, St) {
-       const Nt = Nr(tt);
-       !(0, Xt.D)(Nt) && (0, At.e)() && st.e.getLobbyKnownPlayers(Bt, rt, Nt).then((tt => {
-         !0 !== (null === kt || void 0 === kt ? void 0 : kt.aborted) && (0, At.g)(tt.knownPlayers, St)
-       })).catch((tt => {
-         console.warn("Couldn't read the lobby's friends and network players", tt), !0 !== (null === kt || void 0 === kt ? void 0 : kt.aborted) && (0, At.g)([], St)
- ... (1 more removed lines; see GitHub link above)
+       return "footprint" !== ZZ && "gcPressure" !== ZZ
```

#### 20. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L261-L312` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L159) · [Before (L261-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L261-L312)

```diff
-       return tt instanceof Qt.g ? tt.getLobbyName() : tt
-     }
-     setTimeout((() => {
-       window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
-     }), 3e3);
-     const gr = 1e4;
- 
-     function Lr(tt, rt, Bt, Nt) {
-       let gt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         Lt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : gt,
-         Yt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         Dt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       (0, bt.i)();
-       const dt = performance.now();
-       return (0, zt.h)(async function(tt, rt, Bt, Nt) {
-         let gt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
- ... (36 more removed lines; see GitHub link above)
+       return CZ(ZZ) ? "wasm memory was refused" : "gcPressure" === ZZ ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 21. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L316-L360` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L168-L169) · [Before (L316-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L316-L360)

```diff
-       const rt = Ct.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(tt);
-       return rt.isError() ? kt.b.errorWithCode(rt.asError().message, St.n.CONNECT_TO_GAME_SERVER, {
-         severity: "medium"
-       }) : kt.b.value(rt.getValue())
-     }
-     window.leaveGame = () => {
-       (0, pt.m)("/")
-     };
-     var Dr = Bt(2600),
-       dr = Bt(471),
-       xr = Bt(42306),
-       nr = Bt(7030),
-       Ur = Bt(2127),
-       Mr = Bt(2542);
- 
-     function ir() {
- ... (29 more removed lines; see GitHub link above)
+       const fZ = zZ + (0, sZ.k)(ZZ) + ZZ * hZ;
+       return Math.ceil((2 * qZ + fZ) / GZ) * GZ
```

#### 22. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L364-L380` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L182) · [Before (L364-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L364-L380)

```diff
-       (0, wr.d)(), Or || (0, Xr.d)({
-         step: "skip",
-         reason: tt
-       })
-     }
- 
-     function mr() {
-       (0, gt.c)() ? br("join_first"): (0, hr.importClientLoad)().then((async tt => {
-         if ((0, gt.c)()) return void br("join_first");
-         Or = !0, (0, Qr.p)("prefetch");
-         const rt = tt.startLoadAheadOfJoin(jr());
-         (0, Zr.c)((() => {
-           (0, gt.c)() || tt.probeWebgl2AheadOfJoin()
-         })), await rt, (0, wr.d)(), (0, Zr.c)(cr)
-       }), (tt => {
-         console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", tt), br("chunk_failed")
- ... (1 more removed lines; see GitHub link above)
+       return ZZ >= sZ.c ? nZ : JZ
```

#### 23. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L382-L384` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L184) · [Before (L382-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L382-L384)

```diff
-     var yr = Bt(1120),
-       Fr = Bt(1234),
-       pr = Bt(1375);
+     const bZ = 2 * GZ;
```

#### 24. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L386-L398` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L186-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L186-L187) · [Before (L386-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L386-L398)

```diff
-     function ar() {
-       pr.userContextManager.getCurrentUserContext().then((tt => {
-         tt.markTrafficCodeWanted()
-       }), (() => {}))
-     }
-     let sr = null;
- 
-     function Cr(tt, rt) {
-       (sr ??= (0, vt.o)(et.z).then((tt => !0 === tt), (() => !1)), sr).then((async Bt => {
-         if (!Bt || !rt()) return;
-         const kt = await (0, hr.loadWasmPlay)();
-         rt() && kt.loadGameAheadOfCode(tt, rt)
-       })).catch((() => {}))
+     function AZ(ZZ, fZ, QZ) {
+       return ZZ + fZ + bZ > QZ
```

#### 25. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L400-L422` → after: `L189-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L189-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L189-L207) · [Before (L400-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L400-L422)

```diff
- 
-     function Vr() {
-       return Promise.all([Bt.e(271), Bt.e(276)]).then((() => Bt(54515)))
-     }
- 
-     function Tr() {
-       return Bt.e(271).then((() => Bt(54522)))
-     }
-     async function ur() {
-       return await async function() {
-         if ((0, fr.f)()) {
-           if ((0, Lt.f)()) try {
-             await (0, fr.u)("wasm loads ahead");
-             const tt = await (0, hr.importClientLoad)();
-             Or = !0, (0, Qr.p)("prefetch"), await Promise.race([tt.startLoadAheadOfJoin(jr()), Pr()]), await (0, fr.u)("wasm previews");
-             const {
- ... (7 more removed lines; see GitHub link above)
+     const WZ = {
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? ZZ => {
+         requestIdleCallback(ZZ)
+       } : null
+     };
+     class SZ {
+       constructor(ZZ, fZ, QZ) {
+         let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WZ;
+         this.memory = ZZ, this.readPeakStoredChunks = fZ, this.onError = QZ, this.clock = aZ, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
+           reserves: 0,
+           allocations: 0
+         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       }
+       setShed(ZZ, fZ, QZ) {
+         this.shedding = {
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L424-L612` → after: `L209-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L209-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L209-L226) · [Before (L424-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L424-L612)

```diff
-       }(), (0, hr.loadWasmPreviews)()
-     }
-     Wr || (Wr = !0, document.addEventListener("keydown", (tt => {
-       ! function(tt, rt) {
-         if (!Nt.e.get("isKeydownEnabled") || tt.repeat || (0, nr.c)(tt)) return;
-         if ("Escape" !== tt.key && (0, nr.f)(tt.target)) return;
-         const Bt = tt.code;
-         "Escape" === tt.key ? (0, Ur.h)(tt) : Mr.t.OpenSettingsPage.includes(Bt) ? (0, Ur.O)(tt, dr.j.SETTINGS) : Mr.t.OpenSettings.includes(Bt) ? (0, Ur.K)(tt) : Mr.t.OpenCharacterCustomization.includes(Bt) ? (0, xr.c)() || (0, Ur.O)(tt, dr.j.CUSTOMISATION, rt()) : Mr.t.ShowDebu … [truncated]
-           showDebugOverlay: !Nt.e.get("showDebugOverlay")
-         })
-       }(tt, ir)
-     }))), (0, Lt.f)() ? (0, Qr.f)((() => {
-       (0, Dt.f)(mr)
-     })) : br("save_data");
-     const Jr = Nt.e.get("router");
-     null === Jr ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function tt(rt) {
- ... (173 more removed lines; see GitHub link above)
+       }
+       setShedUntilBallast() {
+         this.shedUntilBallast = !0
+       }
+       get shedCount() {
+         return this.sheds
+       }
+       shedDistanceInUse() {
+         return this.distanceInUse
+       }
+       setFootprint(ZZ) {
+         this.footprint = ZZ
+       }
+       setGcPressure(ZZ) {
+         this.gcPressure = {
+           highEpisode: ZZ,
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L635-L654` → after: `L229-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L229-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L229-L232) · [Before (L635-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L635-L654)

```diff
-     }((async function(tt, rt) {
-       let {
-         place: Bt,
-         userContext: Nt,
-         direct: gt,
-         matchedAt: Lt,
-         rematch: Yt
-       } = tt;
-       const Dt = gt ? 1 / 0 : Lt;
-       let dt;
-       try {
-         dt = await (0, hr.loadWasmPlay)()
-       } catch (xt) {
-         return console.error("The wasm client did not load:", xt), (0, pt.p)({
-           websocketUrl: null
-         }), kt.b.errorWithCode(String(xt), St.n.CONNECT_TO_GAME_SERVER, {
- ... (4 more removed lines; see GitHub link above)
+       setCeiling(ZZ) {
+         this.ceilingBytes = ZZ, this.call((() => {
+           this.memory.setCeiling(ZZ)
+         }), void 0)
```

#### 28. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L656-L685` → after: `L234-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L234-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L234-L236) · [Before (L656-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L656-L685)

```diff
-       return dt.playWasmGame({
-         userContext: Nt,
-         place: Bt,
-         matchedAt: Dt,
-         rematch: Yt
-       }, rt)
-     }));
- 
-     function qr() {
-       return (0, hr.loadWasmPlay)().catch((() => {})), Ar(...arguments)
-     }
-   },
-   9852: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => dt,
-       c: () => Ut
- ... (14 more removed lines; see GitHub link above)
+       ceilingMayRefuse(ZZ, fZ) {
+         var QZ;
+         return AZ(this.memory.memoryBytes(), ZZ, null !== (QZ = this.ceilingBytes) && void 0 !== QZ ? QZ : fZ)
```

#### 29. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L687-L692` → after: `L238-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L238-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L238-L252) · [Before (L687-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L687-L692)

```diff
-       const rt = await tt.json().catch((() => null));
-       return "object" === typeof rt && null !== rt && Number.isFinite(rt.version) ? "ours" : "other"
-     }
-     const Ut = new class {
-       constructor(tt) {
-         this.deps = tt, this.autoRetriesLeft = 1, this.aliasFailedAt = null
+       reserveAtJoin(ZZ) {
+         let {
+           targetBytes: fZ,
+           leastBytes: QZ
+         } = ZZ;
+         const aZ = this.memory.memoryBytes(),
+           sZ = aZ + QZ,
+           GZ = Math.max(fZ + (this.ballastOn() ? gZ : 0), sZ),
+           pZ = this.call((() => this.memory.reserveUpFront(GZ) ? "target" : GZ > sZ && this.memory.reserveUpFront(sZ) ? "least" : "none"), "none");
+         if (this.stopped) return !1;
+         if ("target" !== pZ) {
+           const ZZ = "least" === pZ ? `took ${sZ} bytes instead` : "frames grow it in steps";
+           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${GZ} bytes was refused at ${aZ} bytes; ${ZZ}`)
+         }
+         return this.joinReserveTaken = pZ, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== pZ && this.shedFor("joinReserve"), "none" !== pZ
```

#### 30. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L694-L695` → after: `L254-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L254-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L254-L271) · [Before (L694-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L694-L695)

```diff
-       hostFor(tt) {
-         return (0, kt.n)(tt) && this.holdsAlias() ? (0, kt.f)(tt) : tt
+       afterFrame() {
+         if (this.stopped) return;
+         const ZZ = this.clock.now(),
+           fZ = null !== this.stepsHeldUntil && ZZ >= this.stepsHeldUntil;
+         if (fZ && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
+         if (null === this.stepsHeldUntil && ZZ >= this.ballastCheckAt) {
+           const fZ = this.takeBallast(ZZ);
+           if (this.stopped) return;
+           if (0 === fZ && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(ZZ), this.stopped)) return
+         }
+         const QZ = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
+           aZ = fZ && "now" === QZ ? "none" : QZ,
+           {
+             requestIdle: sZ
+           } = this.clock;
+         "now" === aZ || null !== this.pendingSince && ZZ - this.pendingSince >= 500 ? this.step() : "idle" === aZ && null === this.pendingSince && (null === sZ ? this.step() : (this.pendingSince = ZZ, sZ((() => {
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L697-L701` → after: `L273-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L273-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L273-L278) · [Before (L697-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L697-L701)

```diff
-       async afterJoinFailed(tt, rt) {
-         let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         if (!this.deps.enabled) return null;
-         const St = new URL(tt).hostname;
-         return (0, kt.l)(St) ? await this.afterAliasJoinFailed(St, rt, Bt) : void 0 !== rt.gameServerUnreachable && this.checksJoinsTo(St) && this.settle(await this.check(St)) ? "reroute" : null
+       refreshStats() {
+         this.call((() => {
+           var ZZ, fZ;
+           (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (fZ = this.shedding.readDistanceInUse()) && void 0 !== fZ ? fZ : this.distanceInUse);
+           null === (ZZ = this.footprint) || void 0 === ZZ || ZZ.read(this.memory.memoryBytes() + this.workersMemoryBytes())
+         }), void 0)
```

#### 32. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L703-L704` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L280-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L280-L281) · [Before (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L703-L704)

```diff
-       holdsAlias() {
-         return this.deps.enabled && "cloudflare" === this.heldRoute()
+       stop() {
+         this.stopped = !0, this.pendingSince = null
```

#### 33. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L706-L707` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L283-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L283-L284) · [Before (L706-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L706-L707)

```diff
-       aliasFailurePending() {
-         return null !== this.aliasFailedAt
+       noteMeshWorker(ZZ, fZ) {
+         this.noteWorker(`Mesh${ZZ}`, fZ)
```

#### 34. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L709-L710` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L286-L287) · [Before (L709-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L709-L710)

```diff
-       hasAutoRetry() {
-         return this.autoRetriesLeft > 0
+       meshWorkerGone(ZZ) {
+         this.workerGone(`Mesh${ZZ}`)
```

#### 35. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L712-L713` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L289-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L289-L290) · [Before (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L712-L713)

```diff
-       takeAutoRetry() {
-         return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
+       noteWorldgen(ZZ) {
+         this.noteWorker("Worldgen", ZZ)
```

#### 36. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L715-L717` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L292-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L292-L293) · [Before (L715-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L715-L717)

```diff
-       async waitToRetry(tt) {
-         const rt = 1e3 + 2e3 * this.deps.random();
-         return await this.deps.sleep(rt, tt).then((() => !0), (() => !1))
+       worldgenGone() {
+         this.workerGone("Worldgen")
```

#### 37. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L719-L720` → after: `L295-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L295-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L295-L300) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L719-L720)

```diff
-       afterAutoRetryJoined(tt) {
-         this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", tt)
+       noteWorker(ZZ, fZ) {
+         const QZ = this.workers.get(ZZ);
+         null !== QZ && void 0 !== QZ && QZ.gone && (this.replacedRefusals.reserves += QZ.stats.reservesRefused, this.replacedRefusals.allocations += QZ.stats.allocationsRefused), this.workers.set(ZZ, {
+           stats: fZ,
+           gone: !1
+         })
```

#### 38. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L722-L728` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L302-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L302-L304) · [Before (L722-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L722-L728)

```diff
-       afterAutoRetryFailed(tt) {
-         if (!this.deps.enabled) return;
-         if (null === tt) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
-         const {
-           joinFailure: rt
-         } = tt;
-         void 0 === rt ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === rt.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", rt.code) : this.deps.report("game_server_route", `cf_retry_failed:${rt.at}`, rt.code)
+       workerGone(ZZ) {
+         const fZ = this.workers.get(ZZ);
+         fZ && (fZ.gone = !0)
```

#### 39. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L730-L733` → after: `L306-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L306-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L306-L326) · [Before (L730-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L730-L733)

```diff
-       afterMatchmade(tt) {
-         if (!this.deps.enabled || null === this.aliasFailedAt) return;
-         const rt = (0, kt.l)(new URL(tt).hostname);
-         this.deps.report("game_server_route", rt ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+       details() {
+         var ZZ, fZ;
+         const QZ = this.memory.memoryBytes(),
+           sZ = {
+             wasmMemoryNow: `${(0,aZ.h)(QZ)} MiB`,
+             wasmMemoryMiB: String(Math.floor(QZ / aZ.f))
+           };
+         null !== this.joinReserveTaken && (sZ.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (sZ.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
+         const GZ = this.main;
+         if (GZ) {
+           sZ.wasmMemoryMain = LZ(GZ);
+           const ZZ = Math.max(0, GZ.peakLiveBytes - this.ballastPeakBytes),
+             fZ = 0 === this.peakStoredChunks ? "-" : (ZZ / this.peakStoredChunks / aZ.e).toFixed(1);
+           sZ.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${fZ} KiB`
+         }
+         for (const [aZ, {
+ ... (5 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L735-L740` → after: `L328-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L328-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L328-L344) · [Before (L735-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L735-L740)

```diff
-       async checkStalledJoin(tt, rt, Bt) {
-         const kt = new URL(tt).hostname;
-         if (!this.deps.enabled || !this.checksJoinsTo(kt) || !await this.deps.seatLegs.whenSlow(rt)) return null;
-         const St = this.deps.seatLegs.answered,
-           Nt = await this.check(kt);
-         return Bt() ? this.settle(Nt) ? "blocked" : "reported" : "blocked" !== Nt.outcome || rt.aborted || this.deps.seatLegs.answered !== St ? null : (this.settle(Nt), "blocked")
+       pageKillSnapshot() {
+         var ZZ, fZ, QZ, sZ, GZ;
+         let pZ = (null !== (ZZ = null === (fZ = this.main) || void 0 === fZ ? void 0 : fZ.reservesRefused) && void 0 !== ZZ ? ZZ : 0) + this.replacedRefusals.reserves,
+           yZ = (null !== (QZ = null === (sZ = this.main) || void 0 === sZ ? void 0 : sZ.allocationsRefused) && void 0 !== QZ ? QZ : 0) + this.replacedRefusals.allocations;
+         for (const {
+             stats: aZ
+           }
+           of this.workers.values()) pZ += aZ.reservesRefused, yZ += aZ.allocationsRefused;
+         return {
+           wasmMainMiB: Number((0, aZ.h)(this.memory.memoryBytes())),
+           wasmWorkersMiB: Number((0, aZ.h)(this.workersMemoryBytes())),
+           peakStoredChunks: this.peakStoredChunks,
+           refusedReserves: pZ,
+           refusedAllocations: yZ,
+           sheds: this.sheds,
+           ...null === (GZ = this.footprint) || void 0 === GZ ? void 0 : GZ.snapshot()
+ ... (1 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L742-L743` → after: `L346-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L346-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L346-L353) · [Before (L742-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L742-L743)

```diff
-       afterAliasJoinLeft(tt) {
-         this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", tt)
+       workersMemoryBytes() {
+         let ZZ = 0;
+         for (const {
+             stats: fZ,
+             gone: QZ
+           }
+           of this.workers.values()) ZZ += QZ ? 0 : fZ.memoryBytes;
+         return ZZ
```

#### 42. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L745-L755` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L355-L356) · [Before (L745-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L745-L755)

```diff
-       afterJoined(tt) {
-         if (!this.deps.enabled) return;
-         this.aliasFailedAt = null;
-         const rt = new URL(tt).hostname,
-           Bt = (0, kt.l)(rt);
-         if (Bt) this.deps.report("game_server_route", "cf_join", 0);
-         else if (!(0, kt.n)(rt) || this.deps.random() >= .01) return;
-         const St = Bt ? (0, kt.i)(rt) : rt;
-         this.deps.delay(2e4).then((async () => {
-           await this.reportRtt(St, "direct", "direct_failed"), await this.reportRtt((0, kt.f)(St), "cf", "cf_failed")
-         }))
+       checkFootprint() {
+         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
```

#### 43. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L757-L766` → after: `L358-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L358-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L358-L364) · [Before (L757-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L757-L766)

```diff
-       async afterAliasJoinFailed(tt, rt, Bt) {
-         var kt;
-         let {
-           gameServerUnreachable: St,
-           joinFailure: Nt
-         } = rt;
-         return void 0 === Nt ? null : "refused" === Nt.at ? (this.deps.report("game_server_route", "cf_join_refused", Nt.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Nt.at}`, Nt.code), null !== Bt && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
-           route: "direct",
-           until: this.deps.now() + 36e5
-         }), null))
+       checkGcPressure(ZZ) {
+         const fZ = this.gcPressure;
+         if (null === fZ) return;
+         if (null !== fZ.nextAt || "undefined" !== typeof document && document.hidden || (fZ.nextAt = ZZ + 6e4), null === fZ.nextAt || ZZ < fZ.nextAt) return;
+         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
+         const QZ = fZ.highEpisode();
+         null !== QZ && QZ !== fZ.shedEpisode && (fZ.shedEpisode = QZ, fZ.nextAt = ZZ + 3e4, this.shedFor("gcPressure"))
```

#### 44. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L768-L769` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L366-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L366-L367) · [Before (L768-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L768-L769)

```diff
-       checksJoinsTo(tt) {
-         return (0, kt.n)(tt) && "direct" !== this.heldRoute()
+       step() {
+         this.reserveStep(NZ, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
```

#### 45. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L771-L779` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L369-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L369-L370) · [Before (L771-L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L771-L779)

```diff
-       settle(tt) {
-         let {
-           outcome: rt,
-           cfMs: Bt
-         } = tt;
-         return this.deps.report("game_server_route", rt, Bt), "blocked" === rt && (this.store({
-           route: "cloudflare",
-           until: this.deps.now() + 1728e5
-         }), !0)
+       reserveStep(ZZ, fZ) {
+         return this.pendingSince = null, this.call((() => this.memory.reserveAhead(ZZ)), fZ)
```

#### 46. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L781-L800` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L372-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L372-L373) · [Before (L781-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L781-L800)

```diff
-       async check(tt) {
-         const rt = this.probeHost((0, kt.f)(tt));
-         if ("none" !== (await this.probeHost(tt)).answer) return {
-           outcome: "direct_reachable",
-           cfMs: 0
-         };
-         const {
-           answer: Bt,
-           ms: St
-         } = await rt;
-         return "ours" !== Bt && "ipv6Refused" !== Bt ? {
-           outcome: "cf_unreachable",
-           cfMs: 0
-         } : "none" !== (await this.probeHost(tt)).answer ? {
-           outcome: "direct_reachable",
-           cfMs: St
- ... (4 more removed lines; see GitHub link above)
+       ballastOn() {
+         return null !== this.shedding
```

#### 47. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L802-L804` → after: `L375-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L375-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L375-L379) · [Before (L802-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L802-L804)

```diff
-       async reportRtt(tt, rt, Bt) {
-         const kt = "ours" === (await this.probeHost(tt)).answer ? await this.probeHost(tt) : null;
-         "ours" === (null === kt || void 0 === kt ? void 0 : kt.answer) ? this.deps.report("game_server_rtt", rt, kt.ms): this.deps.report("game_server_rtt", Bt, 0)
+       takeBallast(ZZ) {
+         if (!this.ballastOn() || null === this.joinReserveTaken) return null;
+         this.ballastCheckAt = ZZ + 1e3;
+         const fZ = this.call((() => this.memory.takeBallast()), 0);
+         return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, fZ), fZ
```

#### 48. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L806-L807` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L381-L383) · [Before (L806-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L806-L807)

```diff
-       probeHost(tt) {
-         return this.deps.probe(`https://${tt}/version`, 8e3)
+       stepForBallast(ZZ) {
+         const fZ = this.reserveStep(IZ, !1);
+         this.stopped || (fZ ? 0 !== this.takeBallast(ZZ) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
```

#### 49. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L809-L820` → after: `L385-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L385-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L385-L386) · [Before (L809-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L809-L820)

```diff
-       stored() {
-         return function(tt) {
-           if ("object" !== typeof tt || null === tt) return null;
-           const {
-             route: rt,
-             until: Bt
-           } = tt;
-           return "cloudflare" !== rt && "direct" !== rt || "number" !== typeof Bt ? null : {
-             route: rt,
-             until: Bt
-           }
-         }(this.deps.storage.getItem(xt))
+       takePressure() {
+         return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
```

#### 50. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L822-L824` → after: `L388-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L388-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L388-L389) · [Before (L822-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L822-L824)

```diff
-       heldRoute() {
-         const tt = this.stored();
-         return null !== tt && tt.until > this.deps.now() ? tt.route : null
+       stopSteps(ZZ) {
+         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ZZ}: frames grow on demand from here`)
```

#### 51. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L826-L827` → after: `L391-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L391-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L391-L402) · [Before (L826-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L826-L827)

```diff
-       store(tt) {
-         this.deps.storage.setItem(xt, tt)
+       shedFor(ZZ) {
+         const {
+           shedding: fZ
+         } = this;
+         if (null === fZ) return;
+         this.pendingSince = null;
+         const QZ = this.call((() => fZ.shed(ZZ)), null);
+         if (this.stopped) return;
+         if (null === QZ) return void(CZ(ZZ) && this.stopSteps("nothing is left to shed"));
+         this.sheds++, this.shedCap = QZ, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
+         const aZ = "gcPressure" === ZZ ? ++this.gcSheds : this.sheds - this.gcSheds;
+         fZ.report(ZZ, aZ, this.details())
```

#### 52. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L829-L844` → after: `L404-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L404-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L404-L409) · [Before (L829-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L829-L844)

```diff
-     }({
-       storage: St.i,
-       probe: async function(tt, rt) {
-         const Bt = performance.now(),
-           kt = await (0, gt.m)(tt, {
-             cache: "no-store"
-           }, rt, (async tt => {
-             const rt = Math.round(performance.now() - Bt);
-             return {
-               answer: await nt(tt),
-               ms: rt
-             }
-           }));
-         return null !== kt && void 0 !== kt ? kt : {
-           answer: "none",
-           ms: 0
+       call(ZZ, fZ) {
+         if (this.stopped) return fZ;
+         try {
+           return ZZ()
+         } catch (QZ) {
+           return this.stop(), this.onError(QZ), fZ
```

#### 53. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L1062-L1063` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L415-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/171.js#L415-L416) · [Before (L1062-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/171.js#L1062-L1063)

```diff
-       var rt, Bt;
-       return null !== (rt = null === (Bt = (0, kt.q)(tt)) || void 0 === Bt ? void 0 : Bt.defaultListedVariation) && void 0 !== rt ? rt : tt
+       const fZ = (ZZ, fZ) => `${ZZ}/${(0,aZ.h)(fZ)}`;
+       return `memory ${(0,aZ.h)(ZZ.memoryBytes)} live ${(0,aZ.h)(ZZ.liveBytes)} peak ${(0,aZ.h)(ZZ.peakLiveBytes)} unused ${(0,aZ.h)(ZZ.unusedBytes)} ceiling ${(0,aZ.h)(ZZ.ceilingBytes)} MiB; grows upFront ${fZ(ZZ.grows.upFront,ZZ.grownBytes.upFront)} ahead ${fZ(ZZ.grows.ahead,ZZ … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L4-L8)

```diff
-   9859: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => gt,
-       f: () => St,
-       j: () => Nt
+   43544: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       getShaderKitDownloads: () => gZ
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L10-L63` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L8-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L8-L20) · [Before (L10-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L10-L63)

```diff
-     var kt = Bt(1110);
-     class St extends Error {
-       constructor(tt) {
-         super("The game server didn't answer in time"), this.leg = tt, this.name = "SeatRequestTimedOut"
-       }
-     }
-     const Nt = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
- ... (38 more removed lines; see GitHub link above)
+     var aZ = QZ(10138);
+     const sZ = "low high ultra".split(" ");
+ 
+     function GZ(ZZ, fZ) {
+       var QZ, aZ;
+       const sZ = null !== (QZ = null === (aZ = /^\/\/ ?(.*)$/m.exec(fZ)) || void 0 === aZ ? void 0 : aZ[1]) && void 0 !== QZ ? QZ : "";
+       return {
+         name: ZZ,
+         fileName: ZZ,
+         detail: /^[^.]*\.?/.exec(sZ)[0],
+         blob: () => new Blob([fZ], {
+           type: "text/plain"
+         })
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L77` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L25-L26) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L77)

```diff
-       return (tt / St).toFixed(1)
+       const fZ = sZ.indexOf(ZZ.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === fZ ? sZ.length : fZ
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L101-L102` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L29-L30) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L101-L102)

```diff
-     function Dt(tt) {
-       return Math.floor(St * tt / Nt)
+     function yZ(ZZ, fZ) {
+       return ZZ.name.localeCompare(fZ.name)
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L106-L110` → after: `L34-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L34-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L34-L72) · [Before (L106-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L106-L110)

```diff
-       const rt = xt(tt);
-       let Bt = kt.h.maxChunkHorizAddDistance,
-         St = kt.h.maxChunkVertAddDistance;
-       if (nt(Bt + 1, St + 1) <= rt) return null;
-       for (; nt(Bt + 1, St + 1) > rt && (Bt > 0 || St > 0);) Bt > St ? Bt-- : St--;
+       const fZ = new Map,
+         QZ = [];
+       for (const [aZ, pZ] of ZZ) {
+         var sZ;
+         const ZZ = aZ.indexOf("/");
+         if (-1 === ZZ) {
+           aZ.endsWith(".wgsl") && QZ.push(GZ(aZ, pZ));
+           continue
+         }
+         const yZ = aZ.slice(0, ZZ),
+           rZ = null !== (sZ = fZ.get(yZ)) && void 0 !== sZ ? sZ : new Map;
+         rZ.set(aZ.slice(ZZ + 1), pZ), fZ.set(yZ, rZ)
+       }
+       const rZ = [...fZ].map((ZZ => {
+           let [fZ, QZ] = ZZ;
+           return function(ZZ, fZ) {
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L112-L113` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L74-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L74-L76) · [Before (L112-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L112-L113)

```diff
-         horizontal: Bt,
-         vertical: St
+         packs: rZ.filter((ZZ => !NZ(ZZ))).sort(((ZZ, fZ) => gZ(fZ) - gZ(ZZ) || yZ(ZZ, fZ))),
+         presets: rZ.filter(NZ).sort(((ZZ, fZ) => pZ(ZZ) - pZ(fZ) || yZ(ZZ, fZ))),
+         apiFiles: QZ
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L117-L133` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L81-L82) · [Before (L117-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L117-L133)

```diff
-     function xt(tt) {
-       return tt - Math.floor(tt / 6)
-     }
- 
-     function nt(tt, rt) {
-       const Bt = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && rt >= 2 && tt >= 2.5,
-         kt = Math.max(tt, rt);
-       let St = 0;
-       for (let Nt = -kt; Nt <= kt; Nt++)
-         for (let gt = -kt; gt <= kt; gt++)
-           for (let Lt = -kt; Lt <= kt; Lt++) Ut(tt, rt, Nt, Bt && 1 === Math.abs(gt) ? 0 : gt, Lt) && St++;
-       return St
-     }
- 
-     function Ut(tt, rt, Bt, kt, St) {
-       const Nt = Bt * Bt + St * St;
- ... (1 more removed lines; see GitHub link above)
+     function gZ() {
+       return rZ(new Map(NZ.keys().filter((ZZ => ZZ.startsWith("./"))).sort().map((ZZ => [ZZ.slice(2), NZ(ZZ)]))))
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L136` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L85) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L136)

```diff
-   41880: (tt, rt, Bt) => {
+   10138: (ZZ, fZ, QZ) => {
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L138-L142` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L87) · [Before (L138-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L138-L142)

```diff
-       e: () => Pt,
-       i: () => wt,
-       j: () => Zt,
-       n: () => Ot,
-       t: () => Ut
+       c: () => GZ
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L144-L152` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L89-L95) · [Before (L144-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L144-L152)

```diff
-     var kt = Bt(41610),
-       St = Bt(41863);
-     const Nt = 64 * kt.e,
-       gt = 40 * kt.f,
-       Lt = 36 * kt.f,
-       Yt = 20 * kt.f,
-       Dt = 2 * kt.f,
-       dt = 5 * kt.f,
-       xt = 3 * kt.f;
+     const aZ = Array.from({
+       length: 256
+     }, ((ZZ, fZ) => {
+       let QZ = fZ;
+       for (let aZ = 0; aZ < 8; aZ++) QZ = 1 & QZ ? 3988292384 ^ QZ >>> 1 : QZ >>> 1;
+       return QZ >>> 0
+     }));
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L155` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L98-L100) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L155)

```diff
-       return "footprint" !== tt && "gcPressure" !== tt
+       let fZ = 4294967295;
+       for (const QZ of ZZ) fZ = aZ[255 & (fZ ^ QZ)] ^ fZ >>> 8;
+       return (4294967295 ^ fZ) >>> 0
```

#### 12. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L159` → after: `L104-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L104-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L104-L129) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L159)

```diff
-       return nt(tt) ? "wasm memory was refused" : "gcPressure" === tt ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+       const QZ = new TextEncoder,
+         aZ = {
+           time: (GZ = fZ).getHours() << 11 | GZ.getMinutes() << 5 | Math.floor(GZ.getSeconds() / 2),
+           date: Math.max(1980, GZ.getFullYear()) - 1980 << 9 | GZ.getMonth() + 1 << 5 | GZ.getDate()
+         };
+       var GZ;
+       const pZ = [],
+         yZ = [];
+       let rZ = 0;
+       for (const KZ of ZZ) {
+         const ZZ = QZ.encode(KZ.name),
+           fZ = QZ.encode(KZ.text),
+           GZ = sZ(fZ),
+           NZ = new DataView(new ArrayBuffer(30));
+         NZ.setUint32(0, 67324752, !0), NZ.setUint16(4, 20, !0), NZ.setUint16(6, 2048, !0), NZ.setUint16(8, 0, !0), NZ.setUint16(10, aZ.time, !0), NZ.setUint16(12, aZ.date, !0), NZ.setUint32(14, GZ, !0), NZ.setUint32(18, fZ.length, !0), NZ.setUint32(22, fZ.length, !0), NZ.setUint1 … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L161-L165` → after: `L131-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L131-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L131-L181) · [Before (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L161-L165)

```diff
-     const Mt = 2 * kt.f,
-       it = 4 * kt.f,
-       Wt = 35 * kt.f + Mt + it,
-       ft = 6.5 * kt.f,
-       Kt = 132.5 * kt.e;
+   },
+   43553: (ZZ, fZ, QZ) => {
+     var aZ = {
+       "./bloxd-api.wgsl": 8329,
+       "./clouds/clouds.wgsl": 43558,
+       "./clouds/pack.json": 43564,
+       "./clouds/pack.wgsl": 43572,
+       "./crack/pack.json": 43574,
+       "./crack/pack.wgsl": 43583,
+       "./default/pack.json": 43592,
+       "./default/pack.wgsl": 8333,
+       "./dissolve/pack.json": 43598,
+       "./dissolve/pack.wgsl": 43602,
+       "./invert/pack.json": 43605,
+       "./invert/pack.wgsl": 43608,
+       "./preset_high/clouds.wgsl": 43617,
+ ... (35 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L168-L169` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L184-L185) · [Before (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L168-L169)

```diff
-       const rt = ft + (0, St.l)(tt) + tt * Kt;
-       return Math.ceil((2 * Wt + rt) / Nt) * Nt
+       var fZ = GZ(ZZ);
+       return QZ(fZ)
```

#### 15. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L182-L410` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L189-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L189-L191) · [Before (L182-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L182-L410)

```diff
-       return tt >= St.b ? Xt : Qt
-     }
-     const ht = 2 * Nt;
- 
-     function Ot(tt, rt, Bt) {
-       return tt + rt + ht > Bt
-     }
-     const jt = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? tt => {
-         requestIdleCallback(tt)
-       } : null
-     };
-     class Pt {
-       constructor(tt, rt, Bt) {
-         let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jt;
- ... (213 more removed lines; see GitHub link above)
+       if (!QZ.o(aZ, ZZ)) {
+         var fZ = new Error("Cannot find module '" + ZZ + "'");
+         throw fZ.code = "MODULE_NOT_FOUND", fZ
```

#### 16. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L413-L417` → after: `L195-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L195-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/172.js#L195-L329) · [Before (L413-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/172.js#L413-L417)

```diff
- 
-     function ct(tt) {
-       const rt = (tt, rt) => `${tt}/${(0,kt.g)(rt)}`;
-       return `memory ${(0,kt.g)(tt.memoryBytes)} live ${(0,kt.g)(tt.liveBytes)} peak ${(0,kt.g)(tt.peakLiveBytes)} unused ${(0,kt.g)(tt.unusedBytes)} ceiling ${(0,kt.g)(tt.ceilingBytes)} MiB; grows upFront ${rt(tt.grows.upFront,tt.grownBytes.upFront)} ahead ${rt(tt.grows.ahead,tt … [truncated]
-     }
+     sZ.keys = function() {
+       return Object.keys(aZ)
+     }, sZ.resolve = GZ, ZZ.exports = sZ, sZ.id = 43553
+   },
+   43558: ZZ => {
+     ZZ.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
+   },
+   43564: ZZ => {
+     ZZ.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
+   },
+   43572: ZZ => {
+     ZZ.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
+   },
+   43574: ZZ => {
+     ZZ.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
+   },
+ ... (119 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L4-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L4-L6)

```diff
-   43062: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       getShaderKitDownloads: () => dt
+   42852: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => rZ,
+       d: () => uZ,
+       h: () => gZ,
+       i: () => yZ,
+       l: () => IZ,
+       o: () => vZ,
+       p: () => pZ,
+       s: () => KZ
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L9` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L15-L17) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L8-L9)

```diff
-     var kt = Bt(9868);
-     const St = "low high ultra".split(" ");
+     var aZ = QZ(7364);
+     let sZ = !1;
+     const GZ = new Set;
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L11-L19` → after: `L19-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L19-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L19-L130) · [Before (L11-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L11-L19)

```diff
-     function Nt(tt, rt) {
-       var Bt, kt;
-       const St = null !== (Bt = null === (kt = /^\/\/ ?(.*)$/m.exec(rt)) || void 0 === kt ? void 0 : kt[1]) && void 0 !== Bt ? Bt : "";
-       return {
-         name: tt,
-         fileName: tt,
-         detail: /^[^.]*\.?/.exec(St)[0],
-         blob: () => new Blob([rt], {
-           type: "text/plain"
+     function pZ(ZZ) {
+       if (ZZ !== sZ) {
+         sZ = ZZ;
+         for (const ZZ of GZ) ZZ()
+       }
+     }
+ 
+     function yZ(ZZ) {
+       return GZ.add(ZZ), () => {
+         GZ.delete(ZZ)
+       }
+     }
+ 
+     function rZ() {
+       return sZ
+     }
+ ... (96 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L25-L26` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L142) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L25-L26)

```diff
-       const rt = St.indexOf(tt.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === rt ? St.length : rt
+       return ZZ < 15 ? "<15" : ZZ < 30 ? "15-30" : ZZ < 50 ? "30-50" : "50+"
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L29-L30` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L145-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L145-L146) · [Before (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L29-L30)

```diff
-     function Lt(tt, rt) {
-       return tt.name.localeCompare(rt.name)
+     function GZ(ZZ) {
+       return Math.round(10 * ZZ) / 10
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L34-L36` → after: `L156-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L156-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L156-L164) · [Before (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L34-L36)

```diff
-       const rt = new Map,
-         Bt = [];
-       for (const [kt, gt] of tt) {
+       if ("error" === ZZ.type) {
+         const {
+           error: fZ,
+           filename: QZ
+         } = ZZ;
+         return fZ instanceof Error && (QZ.startsWith(window.location.origin) || QZ.startsWith("wasm://"))
+       }
+       const fZ = ZZ.reason;
+       if (fZ instanceof Error) {
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L38-L41` → after: `L166-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L166-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L166-L290) · [Before (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L38-L41)

```diff
-         const tt = kt.indexOf("/");
-         if (-1 === tt) {
-           kt.endsWith(".wgsl") && Bt.push(Nt(kt, gt));
-           continue
+         const ZZ = `${fZ.name}: ${fZ.message}`;
+         return !(0, aZ.s)(null !== (QZ = fZ.stack) && void 0 !== QZ ? QZ : "") && !(0, aZ.l)(ZZ) && !(0, aZ.p)(ZZ)
+       }
+       return "string" === typeof fZ && !(0, aZ.l)(fZ)
+     }
+   },
+   43375: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => XZ
+     });
+     var aZ = QZ(20),
+       sZ = QZ(2671),
+       GZ = QZ(42760),
+       pZ = QZ(23),
+       yZ = QZ(2126),
+       rZ = QZ(43380),
+ ... (109 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L43-L67` → after: `L292-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L292-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L292-L370) · [Before (L43-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L43-L67)

```diff
-         const Lt = kt.slice(0, tt),
-           Yt = null !== (St = rt.get(Lt)) && void 0 !== St ? St : new Map;
-         Yt.set(kt.slice(tt + 1), gt), rt.set(Lt, Yt)
-       }
-       const Yt = [...rt].map((tt => {
-           let [rt, Bt] = tt;
-           return function(tt, rt) {
-             var Bt;
-             const St = rt.get("pack.json");
-             return {
-               name: St && null !== (Bt = JSON.parse(St).name) && void 0 !== Bt ? Bt : tt,
-               fileName: `${tt}.zip`,
-               detail: [...rt.keys()].join(", "),
-               blob: () => {
-                 const Bt = (0, kt.c)([...rt].map((rt => {
-                   let [Bt, kt] = rt;
- ... (9 more removed lines; see GitHub link above)
+       }
+       keyUp(ZZ) {
+         const fZ = this.source.now();
+         this.release(ZZ, fZ) && this.updateActionBits(fZ)
+       }
+       setMouseButtons(ZZ, fZ, QZ) {
+         const aZ = ZZ ^ this.mouseButtons;
+         if (0 === aZ) return;
+         const sZ = aZ & ZZ;
+         this.gameButtons = this.gameButtons & ~sZ & ZZ | (QZ ? sZ : 0), this.mouseButtons = ZZ, this.mouseShortcut = fZ;
+         for (const [GZ, pZ] of cZ) 0 !== (aZ & GZ) && (0 === (ZZ & GZ) ? this.keyUp((0, zZ.d)(pZ)) : !this.typing && this.source.isInPlay() && this.keyDown(pZ, fZ))
+       }
+       reconcile() {
+         const ZZ = this.playStateChangedAtMs,
+           fZ = this.typingTarget;
+         if (this.updateTyping(function(ZZ) {
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L69-L76` → after: `L372-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L372-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L372-L388) · [Before (L69-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L69-L76)

```diff
-           }(rt, Bt)
-         })),
-         Dt = tt => /^preset_/.test(tt.fileName),
-         dt = tt => Number(/^default\.zip$/.test(tt.fileName));
-       return {
-         packs: Yt.filter((tt => !Dt(tt))).sort(((tt, rt) => dt(rt) - dt(tt) || Lt(tt, rt))),
-         presets: Yt.filter(Dt).sort(((tt, rt) => gt(tt) - gt(rt) || Lt(tt, rt))),
-         apiFiles: Bt
+           }
+           return {
+             bound: QZ,
+             actionBits: aZ
+           }
+         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
+       }
+       updateTyping(ZZ) {
+         this.typingTarget = ZZ, this.setTyping(this.source.isTyping(ZZ))
+       }
+       setTyping(ZZ) {
+         ZZ && !this.typing ? (this.typing = !0, this.releaseAll()) : !ZZ && this.typing && this.playStateChanged(), this.typing = ZZ
+       }
+       emit(ZZ, fZ, QZ, aZ, sZ, GZ) {
+         const pZ = zZ.c[ZZ];
+         this.lastRecordMs = Math.max(this.lastRecordMs, GZ);
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L79` → after: `L391-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L391-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L391-L404) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L79)

```diff
-     const Dt = Bt(43069);
+ 
+     function AZ(ZZ) {
+       var fZ;
+       return null !== (fZ = ZZ.composedPath()[0]) && void 0 !== fZ ? fZ : ZZ.target
+     }
+ 
+     function WZ(ZZ, fZ) {
+       return ZZ.push(fZ), () => {
+         const QZ = ZZ.indexOf(fZ); - 1 !== QZ && ZZ.splice(QZ, 1)
+       }
+     }
+     const SZ = "replayInput",
+       LZ = new Set([...vZ.C, ...vZ.j].filter((ZZ => "replayViewerOpen" !== ZZ && "toggleFreeCam" !== ZZ)));
+     let eZ = null;
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L82` → after: `L407-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L407-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L407-L429) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L82)

```diff
-       return Yt(new Map(Dt.keys().filter((tt => tt.startsWith("./"))).sort().map((tt => [tt.slice(2), Dt(tt)]))))
+       var ZZ;
+       return (null !== (ZZ = sZ.c.get("customButtons")) && void 0 !== ZZ ? ZZ : []).filter(gZ.h).map((ZZ => ZZ.keycode))
+     }
+ 
+     function XZ() {
+       return null === eZ && "0" !== String(uZ.j.getItem(SZ)) && (eZ = new bZ({
+         isInPlay: () => "inGame" === aZ.e.get("gameState") && !(0, yZ.o)() && !(0, GZ.d)() && !(0, KZ.c)(),
+         isTyping: NZ.d,
+         getBindings: () => ({
+           ...vZ.s,
+           customButtons: MZ(),
+           pageKeys: (0, rZ.f)()
+         }),
+         ignoredActions: LZ,
+         onBindingsChanged: ZZ => {
+           pZ.l.subscribe("customBindingsChanged", ZZ), sZ.c.subscribe("customButtons", ZZ), sZ.c.subscribeReset(ZZ), (0, rZ.h)(ZZ)
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L85` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L432) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L85)

```diff
-   9868: (tt, rt, Bt) => {
+   42858: (ZZ, fZ, QZ) => {
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L87` → after: `L434-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L434-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L434-L439) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L87)

```diff
-       c: () => Nt
+       b: () => pZ,
+       f: () => uZ,
+       j: () => sZ,
+       k: () => yZ,
+       o: () => NZ,
+       q: () => CZ
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L89-L95` → after: `L441-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L441-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L441-L444) · [Before (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L89-L95)

```diff
-     const kt = Array.from({
-       length: 256
-     }, ((tt, rt) => {
-       let Bt = rt;
-       for (let kt = 0; kt < 8; kt++) Bt = 1 & Bt ? 3988292384 ^ Bt >>> 1 : Bt >>> 1;
-       return Bt >>> 0
-     }));
+     var aZ = QZ(42863);
+     const sZ = "data-camera-fade",
+       GZ = "data-catches-game-presses",
+       pZ = "data-camera-fade-layer";
```

#### 15. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L98-L100` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L447) · [Before (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L98-L100)

```diff
-       let rt = 4294967295;
-       for (const Bt of tt) rt = kt[255 & (rt ^ Bt)] ^ rt >>> 8;
-       return (4294967295 ^ rt) >>> 0
+       return ZZ instanceof Element && ZZ.hasAttribute(GZ)
```

#### 16. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L104-L129` → after: `L452-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L452-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L452-L460) · [Before (L104-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L104-L129)

```diff
-       let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const Bt = new TextEncoder,
-         kt = {
-           time: (Nt = rt).getHours() << 11 | Nt.getMinutes() << 5 | Math.floor(Nt.getSeconds() / 2),
-           date: Math.max(1980, Nt.getFullYear()) - 1980 << 9 | Nt.getMonth() + 1 << 5 | Nt.getDate()
-         };
-       var Nt;
-       const gt = [],
-         Lt = [];
-       let Yt = 0;
-       for (const Ut of tt) {
-         const tt = Bt.encode(Ut.name),
-           rt = Bt.encode(Ut.text),
-           Nt = St(rt),
-           Dt = new DataView(new ArrayBuffer(30));
-         Dt.setUint32(0, 67324752, !0), Dt.setUint16(4, 20, !0), Dt.setUint16(6, 2048, !0), Dt.setUint16(8, 0, !0), Dt.setUint16(10, kt.time, !0), Dt.setUint16(12, kt.date, !0), Dt.setUint32(14, Nt, !0), Dt.setUint32(18, rt.length, !0), Dt.setUint32(22, rt.length, !0), Dt.setUint1 … [truncated]
- ... (10 more removed lines; see GitHub link above)
+       rZ = ZZ
+     }
+ 
+     function gZ() {
+       const ZZ = document.createElement("div"),
+         {
+           style: fZ
+         } = ZZ;
+       return fZ.position = "absolute", fZ.left = "0", fZ.right = "0", fZ.pointerEvents = "none", ZZ
```

#### 17. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L184-L185` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L464-L465) · [Before (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L184-L185)

```diff
-       var rt = Nt(tt);
-       return Bt(rt)
+       const fZ = gZ();
+       return fZ.style[ZZ] = "0", fZ.style.height = 100 * aZ.e + "%", fZ.style.background = "#000000", fZ.style.pointerEvents = "auto", CZ(fZ), fZ
```

#### 18. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L189-L191` → after: `L469-L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L469-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L469-L545) · [Before (L189-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L189-L191)

```diff
-       if (!Bt.o(kt, tt)) {
-         var rt = new Error("Cannot find module '" + tt + "'");
-         throw rt.code = "MODULE_NOT_FOUND", rt
+       ZZ.setAttribute(GZ, "");
+       const fZ = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       ZZ.addEventListener("mousedown", vZ), ZZ.addEventListener("contextmenu", KZ);
+       for (const QZ of fZ) ZZ.addEventListener(QZ, KZ);
+       return () => {
+         ZZ.removeAttribute(GZ), ZZ.removeEventListener("mousedown", vZ), ZZ.removeEventListener("contextmenu", KZ);
+         for (const QZ of fZ) ZZ.removeEventListener(QZ, KZ)
+       }
+     }
+ 
+     function KZ(ZZ) {
+       ZZ.preventDefault(), ZZ.stopPropagation()
+     }
+ 
+     function vZ(ZZ) {
+       KZ(ZZ);
+ ... (61 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L313-L314` → after: `L549-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L549-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L549-L555) · [Before (L313-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L313-L314)

```diff
-   43292: tt => {
-     tt.exports = '{ "apiVersion": 5, "name": "Sway", "author": "Bloxd" }\n'
+   42863: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => aZ,
+       h: () => sZ
+     });
+     const aZ = .12,
+       sZ = 1 - 2 * aZ
```

#### 20. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L316-L317` → after: `L557-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L557-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L557-L584) · [Before (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L316-L317)

```diff
-   43296: tt => {
-     tt.exports = "// Leaves and plants sway in the wind. Off in strict games.\n\nconst AMPLITUDE = 0.1;                   // Maximum displacement, per axis.\nconst SWAY_SECONDS = vec2f(3.5, 4.5);    // Cycle durations for x and z axes.\nconst PHASE_PER_BLOCK = vec2f(0.7, 0.5); // … [truncated]
+   43380: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => pZ,
+       f: () => yZ,
+       h: () => rZ
+     });
+     const aZ = new Map,
+       sZ = [];
+ 
+     function GZ() {
+       for (const ZZ of sZ) ZZ()
+     }
+ 
+     function pZ(ZZ) {
+       var fZ;
+       return aZ.set(ZZ, (null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : 0) + 1), GZ(), () => {
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L319-L320` → after: `L586-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L586-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L586-L648) · [Before (L319-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L319-L320)

```diff
-   43301: tt => {
-     tt.exports = '{ "apiVersion": 5, "name": "Vivid", "author": "Bloxd" }\n'
+   43382: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => uZ,
+       f: () => qZ,
+       i: () => zZ,
+       j: () => gZ,
+       n: () => vZ,
+       r: () => CZ,
+       u: () => NZ,
+       w: () => KZ,
+       z: () => IZ
+     });
+     var aZ = QZ(42048);
+     const sZ = {
+       memoryBytes: () => 0,
+       busy: () => !1
+ ... (47 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L322-L323` → after: `L650-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L650-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L650-L661) · [Before (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L322-L323)

```diff
-   43303: tt => {
-     tt.exports = "// Higher colour saturation, cooler shadows and warmer highlights.\n\nconst CONTRAST = 0.4;                     // 0 = normal contrast. 1 = extreme.\nconst SATURATION = 1.3;                   // Colour saturation multiplier.\nconst SHADOW = vec3f(0.0, 0.03, 0.12 … [truncated]
+   42048: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => aZ,
+       f: () => sZ,
+       h: () => GZ
+     });
+     const aZ = 1024,
+       sZ = 1024 * aZ;
+ 
+     function GZ(ZZ) {
+       return (ZZ / sZ).toFixed(1)
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L325-L326` → after: `L663-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L663-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L663-L683) · [Before (L325-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L325-L326)

```diff
-   43308: tt => {
-     tt.exports = '{ "apiVersion": 5, "name": "Water", "author": "Bloxd" }\n'
+   10155: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => aZ,
+       i: () => GZ,
+       l: () => sZ,
+       p: () => pZ,
+       t: () => rZ,
+       u: () => yZ
+     });
+     const aZ = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+       sZ = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+       GZ = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+       pZ = 3;
+ 
+     function yZ(ZZ) {
+       return void 0 === ZZ ? -1 : sZ.indexOf(ZZ)
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L328-L329` → after: `L685-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L685-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/173.js#L685-L714) · [Before (L328-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/173.js#L328-L329)

```diff
-   43317: tt => {
-     tt.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
+   10163: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => aZ,
+       d: () => GZ,
+       h: () => yZ,
+       k: () => NZ
+     });
+     const aZ = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ZZ => `Key${ZZ}`)), ...Array.from({
+         length: 10
+       }, ((ZZ, fZ) => `Digit${fZ}`)), ...Array.from({
+         length: 12
+       }, ((ZZ, fZ) => `F${fZ+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((ZZ, fZ) => `Numpad${fZ}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       sZ = new Map(aZ.map(((ZZ, fZ) => [ZZ, fZ])));
+ 
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L13` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L4-L6) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L4-L13)

```diff
-   42386: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => Yt,
-       d: () => it,
-       e: () => dt,
-       g: () => Lt,
-       i: () => xt,
-       m: () => Mt,
-       n: () => gt,
-       p: () => Ut
+   44382: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       default: () => hf
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L15-L17` → after: `L8-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L8-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L8-L59) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L15-L17)

```diff
-     var kt = Bt(7030);
-     let St = !1;
-     const Nt = new Set;
+     QZ(8472), QZ(10169), QZ(10175);
+     var aZ = QZ(74),
+       sZ = QZ(1509),
+       GZ = QZ(8399),
+       pZ = QZ(1829),
+       yZ = QZ(1923),
+       rZ = QZ(1970),
+       NZ = QZ(1909),
+       gZ = QZ(1994),
+       IZ = QZ(10207),
+       CZ = QZ(10212),
+       KZ = QZ(7784),
+       vZ = QZ(10230),
+       uZ = QZ(1581),
+       qZ = QZ(1791),
+       zZ = QZ(1422),
+ ... (36 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L20-L23` → after: `L62-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L62-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L62-L77) · [Before (L20-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L20-L23)

```diff
-       if (tt !== St) {
-         St = tt;
-         for (const tt of Nt) tt()
-       }
+       let {
+         names: fZ,
+         assets: QZ,
+         picked: aZ,
+         onPick: sZ
+       } = ZZ;
+       const GZ = (0, AZ.c)();
+       return (0, LZ.jsx)("div", {
+         className: "CreatorProductIconGrid",
+         children: (GZ ? fZ : fZ.slice(0, eZ)).map((ZZ => (0, LZ.jsx)(MZ, {
+           name: ZZ,
+           assets: QZ,
+           picked: ZZ === aZ,
+           onPick: sZ
+         }, ZZ)))
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L27-L38` → after: `L81-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L81-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L81-L128) · [Before (L27-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L27-L38)

```diff
-       return Nt.add(tt), () => {
-         Nt.delete(tt)
-       }
-     }
- 
-     function Yt() {
-       return St
-     }
-     const Dt = new Set;
- 
-     function dt() {
-       for (const tt of Dt) tt()
+       let {
+         picked: fZ,
+         assets: QZ,
+         onPick: GZ
+       } = ZZ;
+       const {
+         t: pZ
+       } = (0, sZ.J)(), [yZ, rZ] = (0, aZ.useState)((() => (0, JZ.m)(fZ) ? "symbols" : "items")), [NZ, gZ] = (0, aZ.useState)(""), IZ = (0, SZ.m)(NZ), CZ = "" !== IZ, {
+         shown: KZ,
+         total: vZ
+       } = (0, aZ.useMemo)((() => (0, SZ.d)(yZ, IZ)), [yZ, IZ]), uZ = (0, aZ.useMemo)((() => [{
+         value: "items",
+         label: pZ("creatorMonetise:iconKind_items")
+       }, {
+         value: "symbols",
+         label: pZ("creatorMonetise:iconKind_symbols")
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L42-L81` → after: `L138-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L138-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L138-L166) · [Before (L42-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L42-L81)

```diff
-       return Dt.add(tt), () => {
-         Dt.delete(tt)
-       }
-     }
-     let nt = null;
- 
-     function Ut(tt) {
-       nt = tt
-     }
- 
-     function Mt() {
-       null !== nt ? nt() : console.warn("Chat button tapped with no chat box mounted")
-     }
- 
-     function it() {
-       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
- ... (24 more removed lines; see GitHub link above)
+       let {
+         code: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, sZ.J)(), [GZ, yZ] = (0, UZ.l)(), rZ = (0, aZ.useRef)(null), NZ = QZ(GZ ? "general:copied" : "general:copy");
+       return (0, LZ.jsxs)("div", {
+         className: "CodeSnippet",
+         children: [(0, LZ.jsx)("pre", {
+           ref: rZ,
+           className: "CodeSnippetText",
+           children: fZ
+         }), (0, LZ.jsx)("button", {
+           type: "button",
+           className: nZ()("CodeSnippetCopy", {
+             CodeSnippetCopied: GZ
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L84-L88` → after: `L182-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L182-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L182-L189) · [Before (L84-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L84-L88)

```diff
-     function gt(tt) {
-       if (kt === tt) return !1;
-       kt = tt;
-       for (const rt of St) rt();
-       return !0
+     function YZ(ZZ, fZ, QZ) {
+       const aZ = JSON.stringify(fZ),
+         {
+           promptMethod: sZ,
+           callback: GZ,
+           idParam: pZ
+         } = DZ[ZZ];
+       return [`// ${QZ.prompt}`, `// ${sZ}(playerId, ${aZ})`, "", GZ, `\tif (${pZ} === ${aZ}) {`, `\t\t// ${QZ.grant}`, "\t}", "}"].join("\n")
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L92-L138` → after: `L193-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L193-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L193-L218) · [Before (L92-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L92-L138)

```diff
-       St.push(tt)
-     }
-   },
-   42920: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => kt
-     });
-     class kt {
-       constructor(tt) {
-         this.events = tt, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(tt, rt) {
-         if (null === tt) return this.recent.length = 0, void this.endEpisode(rt);
-         if (this.sampleSum += tt, this.sampleCount++, this.recent.push(tt), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, tt), this.episode.sum += tt, this.episode.count++), this.recent.length < 5) ret … [truncated]
-         const Bt = function(tt) {
-           let rt = 0;
- ... (31 more removed lines; see GitHub link above)
+       let {
+         kind: fZ,
+         sku: QZ
+       } = ZZ;
+       const {
+         t: aZ
+       } = (0, sZ.J)();
+       return (0, LZ.jsxs)(LZ.Fragment, {
+         children: [(0, LZ.jsx)(kZ, {
+           code: YZ(fZ, QZ, {
+             prompt: aZ(`creatorMonetise:codePrompt_${fZ}`),
+             grant: aZ(`creatorMonetise:codeGrant_${fZ}`)
+           })
+         }), (0, LZ.jsxs)("a", {
+           className: "StudioMonetiseLink StudioMonetiseArrowLink",
+           href: VZ.j,
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L142` → after: `L224-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L224-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L224-L356) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L142)

```diff
-       return tt < 15 ? "<15" : tt < 30 ? "15-30" : tt < 50 ? "30-50" : "50+"
+       let {
+         kind: fZ,
+         product: QZ,
+         statusAction: GZ,
+         form: yZ,
+         assets: rZ,
+         skuFollowsName: gZ,
+         iconFollowsName: IZ,
+         showCode: CZ,
+         problemOf: KZ,
+         update: uZ,
+         showProblem: qZ,
+         onSkuTyped: zZ,
+         onPickIcon: hZ
+       } = ZZ;
+       const {
+ ... (117 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L146` → after: `L360-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L360-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L360-L392) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L146)

```diff
-       return Math.round(10 * tt) / 10
+       let {
+         kind: fZ,
+         price: QZ,
+         locked: aZ,
+         problem: GZ,
+         onChange: pZ,
+         onBlur: yZ
+       } = ZZ;
+       const {
+         t: rZ
+       } = (0, sZ.J)();
+       return (0, LZ.jsx)(tZ.c, {
+         label: rZ(`creatorMonetise:priceLabel_${fZ}`),
+         caption: rZ(aZ ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${fZ}`, EZ.i),
+         problem: GZ,
+         children: (0, LZ.jsxs)("div", {
+ ... (17 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L148-L153` → after: `L394-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L394-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L394-L396) · [Before (L148-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L148-L153)

```diff
-   },
-   42896: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => St
-     });
-     var kt = Bt(1633);
+     var lZ = QZ(10424),
+       xZ = QZ(10409),
+       wZ = QZ(10220);
```

#### 11. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L156-L226` → after: `L399-L414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L399-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L399-L414) · [Before (L156-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L156-L226)

```diff
-       if ("error" === tt.type) {
-         const {
-           error: rt,
-           filename: Bt
-         } = tt;
-         return rt instanceof Error && (Bt.startsWith(window.location.origin) || Bt.startsWith("wasm://"))
-       }
-       const rt = tt.reason;
-       if (rt instanceof Error) {
-         var Bt;
-         const tt = `${rt.name}: ${rt.message}`;
-         return !(0, kt.m)(null !== (Bt = rt.stack) && void 0 !== Bt ? Bt : "") && !(0, kt.k)(tt) && !(0, kt.l)(tt)
-       }
-       return "string" === typeof rt && !(0, kt.k)(rt)
-     }
-   },
- ... (55 more removed lines; see GitHub link above)
+       let {
+         kind: fZ,
+         game: QZ,
+         product: GZ,
+         assets: pZ,
+         onSaved: yZ,
+         close: rZ
+       } = ZZ;
+       const {
+         t: gZ
+       } = (0, sZ.J)(), {
+         userContext: IZ
+       } = (0, zZ.d)(), CZ = null === GZ, [KZ, vZ] = (0, aZ.useState)((() => null === GZ ? (0, EZ.F)(fZ) : (0, EZ.e)(GZ))), [uZ, oZ] = (0, aZ.useState)(new Set), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(!1), [AZ, WZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.us … [truncated]
+       (0, aZ.useEffect)((() => {
+         if (CZ) return (0, hZ.i)((() => {
+           (0, SZ.g)()
```

#### 12. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L228-L246` → after: `L416-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L416-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L416-L499) · [Before (L228-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L228-L246)

```diff
-       }
-       onActions(tt) {
-         return jt(this.actionsListeners, tt)
-       }
-       onPointerLock(tt) {
-         return jt(this.pointerLockListeners, tt)
-       }
-       getActionBits() {
-         return this.actionBits
-       }
-       isPointerLocked() {
-         return this.pointerLocked
-       }
-       isHeld() {
-         if (0 !== this.actionBits) return !0;
-         const tt = this.source.now();
- ... (3 more removed lines; see GitHub link above)
+       }), [CZ]);
+       const PZ = (0, EZ.l)(fZ, KZ, CZ ? QZ.products : null),
+         UZ = Object.keys(PZ).length > 0,
+         kZ = (0, EZ.A)(GZ, KZ),
+         VZ = ZZ => {
+           HZ(null), vZ((fZ => ({
+             ...fZ,
+             ...ZZ
+           })))
+         },
+         DZ = ZZ => {
+           yZ(ZZ), rZ()
+         },
+         YZ = ZZ => {
+           tZ(!0), HZ(null), (0, wZ.p)(IZ, {
+             schematicId: QZ.schematicId,
+ ... (68 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L248-L282` → after: `L501-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L501-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L501-L511) · [Before (L248-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L248-L282)

```diff
-         return !1
-       }
-       listen(tt, rt) {
-         this.doc = rt, this.typingTarget = rt.activeElement, this.typing = this.source.isTyping(rt.activeElement), this.pointerLocked = null !== rt.pointerLockElement;
-         const Bt = {
-           capture: !0,
-           passive: !0
-         };
-         tt.addEventListener("keydown", (tt => {
-           this.updateTyping(Ot(tt)), tt.isComposing || this.typing || this.keyDown(tt.code, tt.altKey || tt.ctrlKey || tt.metaKey)
-         }), Bt), tt.addEventListener("keyup", (tt => {
-           this.typing || ("MetaLeft" === tt.code || "MetaRight" === tt.code ? this.releaseAll() : this.keyUp((0, ft.f)(tt.code)))
-         }), Bt);
-         const kt = tt => {
-           if ("pointerdown" === tt.type ? this.pointersDown.set(tt.pointerId, this.source.now()) : "pointerup" === tt.type && this.pointersDown.delete(tt.pointerId), "mouse" === tt.pointerType && tt.isTrusted) {
-             const rt = ("pointerdown" === tt.type || 0 !== this.gameButtons) && this.source.isOnGame(Ot(tt));
- ... (19 more removed lines; see GitHub link above)
+       }) : (0, LZ.jsxs)(qZ.f, {
+         close: rZ,
+         className: "CreatorProductEditor",
+         title: cZ ? "creatorMonetise:iconTitle" : BZ,
+         padStartsOn: "content",
+         confirm: cZ ? void 0 : {
+           text: "creatorMonetise:sendForReview",
+           disabled: kZ || XZ,
+           loading: XZ,
+           onClick: () => {
+             UZ ? oZ(new Set(Object.keys(PZ))) : YZ((0, EZ.n)(KZ))
```

#### 14. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L284-L350` → after: `L513-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L513-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L513-L517) · [Before (L284-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L284-L350)

```diff
-         }))
-       }
-       keyDown(tt, rt) {
-         const Bt = (0, ft.f)(tt);
-         if (0 === this.held[Bt]) {
-           const tt = this.source.now();
-           this.press(Bt, rt, tt) && this.updateActionBits(tt)
-         }
-       }
-       keyUp(tt) {
-         const rt = this.source.now();
-         this.release(tt, rt) && this.updateActionBits(rt)
-       }
-       setMouseButtons(tt, rt, Bt) {
-         const kt = tt ^ this.mouseButtons;
-         if (0 === kt) return;
- ... (51 more removed lines; see GitHub link above)
+         },
+         cancel: cZ ? {
+           text: "general:back",
+           onClick: () => {
+             bZ(!1)
```

#### 15. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L352-L371` → after: `L519-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L519-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L519-L530) · [Before (L352-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L352-L371)

```diff
-         }
-         if (rt !== this.actionBits) {
-           this.actionBits = rt, this.lastRecordMs = Math.max(this.lastRecordMs, tt);
-           for (const Bt of this.actionsListeners) Bt(rt, tt)
-         }
-       }
-       getKeyTable() {
-         return this.keyTable ??= function(tt, rt) {
-           const Bt = new Uint8Array(ft.d.length),
-             kt = new Uint16Array(ft.d.length);
-           Bt[0] = 1;
-           for (const St of Xt) Bt[(0, ft.f)(St)] = 1;
-           for (const [St, Nt] of Object.entries(tt)) {
-             if (rt.has(St)) continue;
-             const tt = Qt[St],
-               gt = void 0 === tt ? 0 : (0, ft.n)(tt);
- ... (4 more removed lines; see GitHub link above)
+         } : {
+           text: "general:cancel",
+           onClick: rZ
+         },
+         footer: mZ,
+         children: [cZ && (0, LZ.jsx)(dZ, {
+           picked: KZ.icon,
+           assets: pZ,
+           onPick: ZZ => {
+             VZ({
+               icon: ZZ
+             }), WZ(!0), bZ(!1)
```

#### 16. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L373-L375` → after: `L532-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L532-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L532-L554) · [Before (L373-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L373-L375)

```diff
-           return {
-             bound: Bt,
-             actionBits: kt
+         }), !cZ && (0, LZ.jsx)(RZ, {
+           kind: fZ,
+           product: GZ,
+           statusAction: jZ,
+           form: KZ,
+           assets: pZ,
+           skuFollowsName: CZ && !nZ,
+           iconFollowsName: CZ && !AZ,
+           showCode: void 0 === PZ.sku,
+           problemOf: ZZ => {
+             if ((null === iZ || void 0 === iZ ? void 0 : iZ.field) === ZZ) return gZ(iZ.key, EZ.i);
+             const fZ = uZ.has(ZZ) ? PZ[ZZ] : void 0;
+             return void 0 === fZ ? null : gZ(fZ, EZ.i)
+           },
+           update: VZ,
+           showProblem: ZZ => {
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L377-L389` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L556-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L556-L557) · [Before (L377-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L377-L389)

```diff
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(tt) {
-         this.typingTarget = tt, this.setTyping(this.source.isTyping(tt))
-       }
-       setTyping(tt) {
-         tt && !this.typing ? (this.typing = !0, this.releaseAll()) : !tt && this.typing && this.playStateChanged(), this.typing = tt
-       }
-       emit(tt, rt, Bt, kt, St, Nt) {
-         const gt = ft.d[tt];
-         this.lastRecordMs = Math.max(this.lastRecordMs, Nt);
-         for (const Lt of this.keyListeners) Lt(gt, rt, Bt, kt, St, Nt)
-       }
+         })]
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L393-L400` → after: `L564-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L564-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L564-L590) · [Before (L393-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L393-L400)

```diff
-       var rt;
-       return null !== (rt = tt.composedPath()[0]) && void 0 !== rt ? rt : tt.target
-     }
- 
-     function jt(tt, rt) {
-       return tt.push(rt), () => {
-         const Bt = tt.indexOf(rt); - 1 !== Bt && tt.splice(Bt, 1)
-       }
+       let {
+         qP: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, sZ.J)(), aZ = (0, BZ.k)();
+       return (0, LZ.jsxs)(uZ.d, {
+         level: 2,
+         surface: "card",
+         className: "CreatorProductEmpty",
+         children: [(0, LZ.jsx)("ol", {
+           className: "CreatorProductEmptySteps",
+           children: ff.map(((ZZ, fZ) => (0, LZ.jsxs)("li", {
+             children: [(0, LZ.jsx)("span", {
+               className: "CreatorProductEmptyStepNumber",
+               children: fZ + 1
+ ... (11 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L406` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L593) · [Before (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L406)

```diff
-     function mt() {
+     function af(ZZ) {
```

#### 20. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L408` → after: `L595-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L595-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L595-L669) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L408)

```diff
-       return (null !== (tt = St.c.get("customButtons")) && void 0 !== tt ? tt : []).filter(dt.g).map((tt => tt.keycode))
+       let {
+         kind: QZ,
+         game: GZ,
+         countBySku: yZ,
+         assets: rZ,
+         canEdit: gZ,
+         isDeveloper: IZ,
+         onProduct: CZ,
+         onDeleted: KZ
+       } = ZZ;
+       const {
+         t: uZ
+       } = (0, sZ.J)(), qZ = (0, BZ.k)(), [zZ, hZ] = (0, aZ.useState)(void 0), oZ = (0, aZ.useMemo)((() => (0, xZ.A)(GZ.products.filter((ZZ => ZZ.kind === QZ)))), [GZ.products, QZ]), nZ = oZ.filter((ZZ => "approved" === ZZ.status || "pendingReview" === ZZ.status)).length >= vZ.k[Q … [truncated]
+         hZ(ZZ)
+       }), []), bZ = (0, aZ.useCallback)((() => {
+         hZ(null)
+ ... (59 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L410-L418` → after: `L671-L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L671-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L671-L690) · [Before (L410-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L410-L418)

```diff
- 
-     function yt() {
-       return null === bt && "0" !== String(it.i.getItem(Pt)) && (bt = new ht({
-         isInPlay: () => "inGame" === kt.e.get("gameState") && !(0, Lt.s)() && !(0, Nt.c)() && !(0, Ut.d)(),
-         isTyping: Dt.d,
-         getBindings: () => ({
-           ...Mt.t,
-           customButtons: mt(),
-           pageKeys: (0, Yt.f)()
+     var sf = QZ(481),
+       Gf = QZ(4513),
+       pf = QZ(10191);
+     const yf = [{
+         id: "superGems",
+         icon: (0, LZ.jsx)(Gf.g, {}),
+         lead: !0
+       }, {
+         id: "members",
+         icon: (0, LZ.jsx)(pZ.d, {
+           name: "user-group"
+         })
+       }, {
+         id: "coresDelegated",
+         icon: (0, LZ.jsx)(Gf.e, {})
+       }],
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L420-L466` → after: `L692-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L692-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L692-L693) · [Before (L420-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L420-L466)

```diff
-         ignoredActions: ct,
-         onBindingsChanged: tt => {
-           gt.g.subscribe("customBindingsChanged", tt), St.c.subscribe("customButtons", tt), St.c.subscribeReset(tt), (0, Yt.h)(tt)
-         },
-         onPlayStateChanged: tt => {
-           (0, Dt.g)(tt), (0, Nt.h)(tt), (0, Lt.D)(tt), gt.g.subscribe("appManagerUpdated|gameState", tt)
-         },
-         isOnGame: tt => tt instanceof Element && (0, xt.h)(tt) && !(0, nt.l)(tt),
-         now: Wt.b
-       }), bt.listen(window, document)), bt
-     }
-   },
-   42400: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => gt,
-       h: () => it,
- ... (31 more removed lines; see GitHub link above)
+         lead: !0
+       }, ...pf.d];
```

#### 23. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L469-L476` → after: `L696-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L696-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L696-L716) · [Before (L469-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L469-L476)

```diff
-       tt.setAttribute(Nt, "");
-       const rt = ["touchstart", "touchmove", "touchend", "touchcancel"];
-       tt.addEventListener("mousedown", Mt), tt.addEventListener("contextmenu", Ut);
-       for (const Bt of rt) tt.addEventListener(Bt, Ut);
-       return () => {
-         tt.removeAttribute(Nt), tt.removeEventListener("mousedown", Mt), tt.removeEventListener("contextmenu", Ut);
-         for (const Bt of rt) tt.removeEventListener(Bt, Ut)
-       }
+       let {
+         label: fZ,
+         icon: QZ,
+         value: aZ,
+         lead: sZ
+       } = ZZ;
+       return (0, LZ.jsxs)(uZ.d, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: nZ()("StudioMonetiseSalesStat", {
+           StudioMonetiseSalesStatLead: sZ
+         }),
+         children: [(0, LZ.jsxs)("span", {
+           className: "StudioMonetiseSalesStatLabel",
+           children: [QZ, fZ]
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L480` → after: `L720-L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L720-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L720-L781) · [Before (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L480)

```diff
-       tt.preventDefault(), tt.stopPropagation()
+       let {
+         state: fZ,
+         hasApproved: QZ,
+         earnings: aZ
+       } = ZZ;
+       const {
+         t: GZ
+       } = (0, sZ.J)(), yZ = "loaded" === fZ.status && (fZ.data.superGems > 0 || fZ.data.bySku.length > 0);
+       return QZ || yZ || "error" === fZ.status ? (0, LZ.jsxs)("section", {
+         className: "StudioMonetiseSection StudioMonetiseSales",
+         children: [(0, LZ.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, LZ.jsx)(pZ.d, {
+             name: "coins"
+           }), GZ("creatorMonetise:salesTitle")]
+         }), (0, LZ.jsx)("ul", {
+ ... (46 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L484-L567` → after: `L786-L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L786-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L786-L819) · [Before (L484-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L484-L567)

```diff
-       Ut(tt);
-       const rt = document.activeElement;
-       rt instanceof HTMLElement && rt !== document.body && rt.blur()
-     }
-     class it {
-       constructor(tt) {
-         this.getContainer = tt, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(tt, rt) {
-         var Bt;
-         if (!this.elements && rt <= 0) return;
-         const {
-           fade: kt
-         } = this.getElements(), St = null !== (Bt = Yt) && void 0 !== Bt ? Bt : this.getContainer();
-         kt.parentElement !== St && St.appendChild(kt);
-         const Nt = this.markHost(rt > 0 ? Yt : null, rt >= 1);
- ... (68 more removed lines; see GitHub link above)
+       let {
+         status: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, sZ.J)(), [GZ, yZ] = (0, aZ.useState)(!1), rZ = (0, BZ.k)(), CZ = (0, KZ.x)(fZ, !rZ).canAccept, vZ = (0, LZ.jsxs)(LZ.Fragment, {
+         children: [(0, LZ.jsx)(pZ.d, {
+           name: KZ.u.icon
+         }), QZ(KZ.u.labelKey)]
+       });
+       return (0, LZ.jsxs)("div", {
+         className: "StudioGameMonetiseEnable",
+         children: [(0, LZ.jsx)("p", {
+           children: QZ(null !== fZ.agreement ? "creatorMonetise:reacceptLine" : KZ.u.lineKey)
+         }), CZ && (0, LZ.jsx)(NZ.k, {
+           onClick: () => {
+ ... (18 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L571-L579` → after: `L823-L899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L823-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L823-L899) · [Before (L571-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L571-L579)

```diff
-       var rt;
-       return kt.set(tt, (null !== (rt = kt.get(tt)) && void 0 !== rt ? rt : 0) + 1), Nt(), () => {
-         const rt = kt.get(tt) - 1;
-         0 === rt ? kt.delete(tt) : kt.set(tt, rt), Nt()
-       }
-     }
- 
-     function Lt() {
-       return [...kt.keys()]
+       let {
+         schematicId: fZ,
+         gameName: QZ,
+         published: rZ,
+         earnings: NZ,
+         isOwner: gZ,
+         isDeveloper: IZ,
+         load: CZ
+       } = ZZ;
+       const {
+         t: KZ
+       } = (0, sZ.J)(), {
+         state: vZ,
+         onProduct: uZ,
+         onDeleted: qZ
+       } = CZ, zZ = (0, wZ.A)(fZ), hZ = (0, aZ.useMemo)((() => "loaded" === zZ.status ? new Map(zZ.data.bySku.map((ZZ => {
+ ... (61 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L583` → after: `L903-L915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L903-L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L903-L915) · [Before (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L583)

```diff
-       St.push(tt)
+       let {
+         ownerDbId: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, sZ.J)();
+       return (0, LZ.jsxs)(rZ.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: (0, VZ.e)(fZ),
+         children: [QZ("creatorMonetise:creatorDashboard"), (0, LZ.jsx)(pZ.d, {
+           name: "arrow-right"
+         })]
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L609-L613` → after: `L919-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L919-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L919-L922) · [Before (L609-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L609-L613)

```diff
-       Nt = tt
-     }
- 
-     function dt() {
-       return Nt
+       return (0, LZ.jsx)(Kf, {
+         ...ZZ,
+         load: (0, wZ.r)(ZZ.schematicId)
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L617-L621` → after: `L926-L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L926-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L926-L962) · [Before (L617-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L617-L621)

```diff
-       gt = tt, Yt = null === tt ? St : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : St
-     }
- 
-     function nt() {
-       return gt
+       let {
+         isDeveloper: fZ,
+         viewed: QZ,
+         ...aZ
+       } = ZZ;
+       const {
+         t: GZ
+       } = (0, sZ.J)(), pZ = (0, KZ.A)(null === QZ || void 0 === QZ ? void 0 : QZ.owner, {
+         refresh: !0
+       });
+       if ("loading" === pZ.kind) return (0, LZ.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, LZ.jsx)(yZ.d, {})
+       });
+       if ("error" === pZ.kind) return (0, LZ.jsx)("div", {
+         className: "StudioPageMessage",
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L625-L647` → after: `L966-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L966-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L966-L988) · [Before (L625-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L625-L647)

```diff
-       Lt = tt
-     }
- 
-     function Mt() {
-       return Lt
-     }
- 
-     function it() {
-       var tt, rt;
-       return !0 === (null === (tt = gt) || void 0 === tt || null === (rt = tt.currentViewer) || void 0 === rt ? void 0 : rt.inPlayback)
-     }
- 
-     function Wt(tt, rt, Bt) {
-       let St = "off";
-       return !0 === (null === tt || void 0 === tt ? void 0 : tt.recording) ? St = "rec" : rt ? St = "busy" : !0 === (null === tt || void 0 === tt ? void 0 : tt.clipping) && (St = "clip"), "off" === St && 0 === Bt ? null : {
-         recState: St,
- ... (7 more removed lines; see GitHub link above)
+       let {
+         onOwnerKnown: fZ,
+         ...QZ
+       } = ZZ;
+       const {
+         t: GZ
+       } = (0, sZ.J)(), pZ = (0, wZ.r)(QZ.schematicId), rZ = "loaded" === pZ.state.status ? pZ.state.data.ownerDbId : null;
+       return (0, aZ.useEffect)((() => {
+         null !== rZ && (null === fZ || void 0 === fZ || fZ(rZ))
+       }), [rZ, fZ]), "loading" === pZ.state.status ? (0, LZ.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, LZ.jsx)(yZ.d, {})
+       }) : "error" === pZ.state.status ? (0, LZ.jsx)("div", {
+         className: "StudioPageMessage",
+         children: GZ("creatorMonetise:productsFailed")
+       }) : (0, LZ.jsx)(qf, {
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L660` → after: `L992-L1012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L992-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L992-L1012) · [Before (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L660)

```diff
-       return (tt / St).toFixed(1)
+       let {
+         isOwner: fZ,
+         isDeveloper: QZ,
+         onOwnerKnown: aZ,
+         ...sZ
+       } = ZZ;
+       const GZ = (0, BZ.k)();
+       return (0, LZ.jsxs)("div", {
+         className: "StudioMonetise StudioGameMonetise",
+         children: [GZ && (0, LZ.jsx)(zf, {
+           ...sZ,
+           onOwnerKnown: aZ
+         }), !GZ && fZ && (0, LZ.jsx)(qf, {
+           ...sZ,
+           isDeveloper: QZ
+         }), !GZ && !fZ && (0, LZ.jsx)(uf, {
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L663` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L1015) · [Before (L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L663)

```diff
-   9890: (tt, rt, Bt) => {
+   10191: (ZZ, fZ, QZ) => {
```

#### 33. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L667-L690` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L1019) · [Before (L667-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L667-L690)

```diff
-       h: () => St,
-       j: () => gt,
-       l: () => Yt,
-       n: () => Lt
-     });
-     const kt = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       St = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       Nt = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       gt = 3;
- 
-     function Lt(tt) {
-       return void 0 === tt ? -1 : St.indexOf(tt)
-     }
- 
-     function Yt(tt, rt) {
-       return Lt(rt) > Lt(tt) ? rt : tt
- ... (8 more removed lines; see GitHub link above)
+       h: () => NZ
```

#### 34. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L692-L705` → after: `L1021-L1026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1021-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L1021-L1026) · [Before (L692-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L692-L705)

```diff
-     const kt = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((tt => `Key${tt}`)), ...Array.from({
-         length: 10
-       }, ((tt, rt) => `Digit${rt}`)), ...Array.from({
-         length: 12
-       }, ((tt, rt) => `F${rt+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((tt, rt) => `Numpad${rt}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       St = new Map(kt.map(((tt, rt) => [tt, rt])));
- 
-     function Nt(tt) {
-       var rt;
-       return null !== (rt = St.get(tt)) && void 0 !== rt ? rt : 0
-     }
-     const gt = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
+     var aZ = QZ(10180),
+       sZ = QZ(746),
+       GZ = QZ(1509),
+       pZ = QZ(4513),
+       yZ = QZ(1794),
+       rZ = QZ(1395);
```

#### 35. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L708` → after: `L1029-L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1029-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L1029-L1033) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L708)

```diff
-       return /^Key[A-Z]$/.test(tt) ? "letter" : /^(Digit|Numpad)\d$/.test(tt) ? "digit" : gt.has(tt) ? "symbol" : null
+       const fZ = (0, aZ.d)(ZZ);
+       return 0 === fZ ? (0, sZ.M)(Math.round(ZZ)) : ZZ.toLocaleString(void 0, {
+         minimumFractionDigits: fZ,
+         maximumFractionDigits: fZ
+       })
```

#### 36. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L710` → after: `L1035-L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1035-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L1035-L1041) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L710)

```diff
-     const Yt = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
+     const gZ = [{
+       id: "superGems",
+       icon: (0, rZ.jsx)(pZ.g, {})
+     }, {
+       id: "memberCores",
+       icon: (0, rZ.jsx)(pZ.e, {})
+     }];
```

#### 37. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L713` → after: `L1044-L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1044-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/174.js#L1044-L1078) · [Before (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/174.js#L713)

```diff
-       return 1 << Yt.indexOf(tt)
+       let {
+         earnings: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, GZ.J)();
+       return null === fZ ? (0, rZ.jsx)("td", {
+         children: "-"
+       }) : (0, rZ.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, rZ.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: NZ(fZ.total)
+         }), (0, rZ.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: gZ.map((ZZ => {
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L4)

```diff
-   43885: (tt, rt, Bt) => {
+   55485: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L6)

```diff
-       default: () => Wr
+       onCreatorPurchaseGameMessage: () => Tf
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L25` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L8-L21) · [Before (L8-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L8-L25)

```diff
-     Bt(8197), Bt(9944), Bt(9907);
-     var kt = Bt(69),
-       St = Bt(1452),
-       Nt = Bt(8113),
-       gt = Bt(1815),
-       Lt = Bt(1912),
-       Yt = Bt(1977),
-       Dt = Bt(1902),
-       dt = Bt(2002),
-       xt = Bt(9931),
-       nt = Bt(9938),
-       Ut = Bt(8193),
-       Mt = Bt(9968),
-       it = Bt(1540),
-       Wt = Bt(1784),
-       ft = Bt(1366),
- ... (2 more removed lines; see GitHub link above)
+     var aZ = QZ(2637),
+       sZ = QZ(42790),
+       GZ = QZ(1782),
+       pZ = QZ(1937),
+       yZ = QZ(5320),
+       rZ = QZ(3283),
+       NZ = QZ(6082);
+     QZ(5034);
+     var gZ = QZ(2737),
+       IZ = QZ(1509),
+       CZ = QZ(4988),
+       KZ = QZ(4513),
+       vZ = QZ(74),
+       uZ = QZ(1360),
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L27-L52` → after: `L23-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L23-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L23-L58) · [Before (L27-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L27-L52)

```diff
-       Qt = Bt(9982),
-       wt = Bt(5200),
-       ht = Bt(2241),
-       Ot = Bt(7350),
-       jt = Bt(10192),
-       Pt = Bt(9979),
-       ct = Bt(1338);
-     const bt = 40,
-       mt = (0, kt.memo)((function(tt) {
-         let {
-           name: rt,
-           assets: Bt,
-           picked: kt,
-           onPick: St
-         } = tt;
-         const Nt = (0, Qt.i)(rt) ? (0, Pt.g)(rt) : rt;
- ... (10 more removed lines; see GitHub link above)
+       zZ = QZ(1909);
+     class hZ {
+       constructor(ZZ, fZ) {
+         this.delayMs = ZZ, this.now = fZ, this.readyAt = null, this.pressStartedAt = null
+       }
+       open() {
+         this.readyAt = this.now() + this.delayMs
+       }
+       isReady() {
+         return null !== this.readyAt && this.now() >= this.readyAt
+       }
+       pressStarted() {
+         this.pressStartedAt = this.now()
+       }
+       takeClick() {
+         const ZZ = this.pressStartedAt;
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L54-L59` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L60-L67) · [Before (L54-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L54-L59)

```diff
-           children: (0, ct.jsx)(jt.c, {
-             name: rt,
-             assets: Bt
-           })
-         })
-       }));
+           onKeyDownCapture: fZ => {
+             if ("Enter" === fZ.key || " " === fZ.key) return fZ.repeat || !ZZ.isReady() ? (fZ.preventDefault(), void fZ.stopPropagation()) : void ZZ.pressStarted()
+           }
+         }
+       }
+     }
+     var nZ = QZ(1395);
+     const JZ = 2100;
```

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L63-L66` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L71-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L71-L75) · [Before (L63-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L63-L66)

```diff
-         names: rt,
-         assets: Bt,
-         picked: kt,
-         onPick: St
+         disabled: fZ = !1,
+         loading: QZ = !1,
+         onBuy: aZ,
+         analyticsClick: sZ,
+         children: GZ
```

#### 7. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L68-L76` → after: `L77-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L77-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L77-L99) · [Before (L68-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L68-L76)

```diff
-       const Nt = (0, Ot.b)();
-       return (0, ct.jsx)("div", {
-         className: "CreatorProductIconGrid",
-         children: (Nt ? rt : rt.slice(0, bt)).map((tt => (0, ct.jsx)(mt, {
-           name: tt,
-           assets: Bt,
-           picked: tt === kt,
-           onPick: St
-         }, tt)))
+       const [yZ] = (0, vZ.useState)((() => new hZ(JZ, (() => performance.now())))), {
+         ready: rZ,
+         wrapperProps: NZ
+       } = oZ(yZ);
+       return (0, nZ.jsxs)("div", {
+         className: qZ()("CreatorPurchaseBuy", {
+           CreatorPurchaseBuyFilling: !rZ
+         }),
+         ...NZ,
+         children: [(0, nZ.jsx)(zZ.k, {
+           disabled: fZ,
+           loading: QZ,
+           padDefaultFocus: !0,
+           onClick: () => {
+             yZ.takeClick() && null === document.pointerLockElement && (sZ && (0, pZ.reportAnalyticsClick)(sZ), aZ())
+           },
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L82-L84` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L115-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L115-L116) · [Before (L82-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L82-L84)

```diff
-         picked: rt,
-         assets: Bt,
-         onPick: Nt
+         title: fZ,
+         aside: QZ
```

#### 9. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L86-L127` → after: `L118-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L118-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L118-L123) · [Before (L86-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L86-L127)

```diff
-       const {
-         t: gt
-       } = (0, St.B)(), [Lt, Yt] = (0, kt.useState)((() => (0, Qt.i)(rt) ? "symbols" : "items")), [Dt, dt] = (0, kt.useState)(""), xt = (0, Pt.i)(Dt), nt = "" !== xt, {
-         shown: Ut,
-         total: Mt
-       } = (0, kt.useMemo)((() => (0, Pt.b)(Lt, xt)), [Lt, xt]), it = (0, kt.useMemo)((() => [{
-         value: "items",
-         label: gt("creatorMonetise:iconKind_items")
-       }, {
-         value: "symbols",
-         label: gt("creatorMonetise:iconKind_symbols")
-       }]), [gt]);
-       return (0, ct.jsxs)("div", {
-         className: "CreatorProductIconPicker",
-         children: [(0, ct.jsx)(ht.e, {
-           className: "CreatorProductIconSearch",
- ... (26 more removed lines; see GitHub link above)
+       return (0, nZ.jsxs)(MZ.d, {
+         className: "CreatorPurchaseHeader",
+         children: [(0, nZ.jsx)("span", {
+           className: "CreatorPurchaseTitle",
+           children: fZ
+         }), QZ]
```

#### 10. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L139` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L129) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L139)

```diff
-         code: rt
+         kind: fZ
```

#### 11. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L143` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L133) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L143)

```diff
-       } = (0, St.B)(), [Nt, Lt] = (0, ut.l)(), Yt = (0, kt.useRef)(null), Dt = Bt(Nt ? "general:copied" : "general:copy");
+       } = (0, IZ.J)();
```

#### 12. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L145-L164` → after: `L135-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L135-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L135-L139) · [Before (L145-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L145-L164)

```diff
-         className: "CodeSnippet",
-         children: [(0, ct.jsx)("pre", {
-           ref: Yt,
-           className: "CodeSnippetText",
-           children: rt
-         }), (0, ct.jsx)("button", {
-           type: "button",
-           className: Xt()("CodeSnippetCopy", {
-             CodeSnippetCopied: Nt
-           }),
-           title: Dt,
-           "aria-label": Dt,
-           onClick: () => {
-             (0, Tt.l)(rt).then(Lt, (tt => {
-               console.error("Failed to copy a code snippet", tt), document.getSelection().selectAllChildren(Yt.current)
-             }))
- ... (4 more removed lines; see GitHub link above)
+         className: "CreatorPurchaseTestNotice",
+         children: [(0, nZ.jsx)("div", {
+           children: QZ("creatorPurchase:testFree")
+         }), "membership" === fZ && (0, nZ.jsx)("div", {
+           children: QZ("creatorPurchase:testMembershipEnds")
```

#### 13. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L194-L195` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L146-L147) · [Before (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L194-L195)

```diff
-         kind: rt,
-         sku: Bt
+         icon: fZ,
+         className: QZ
```

#### 14. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L197-L216` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L149-L155) · [Before (L197-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L197-L216)

```diff
-       const {
-         t: kt
-       } = (0, St.B)();
-       return (0, ct.jsxs)(ct.Fragment, {
-         children: [(0, ct.jsx)(Jt, {
-           code: zt(rt, Bt, {
-             prompt: kt(`creatorMonetise:codePrompt_${rt}`),
-             grant: kt(`creatorMonetise:codeGrant_${rt}`)
-           })
-         }), (0, ct.jsxs)("a", {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           href: At.h,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           onClick: tt => {
-             (0, Vt.e)(tt, `${Ct.e}${At.h}`)
- ... (4 more removed lines; see GitHub link above)
+       return (0, nZ.jsxs)("div", {
+         className: QZ,
+         children: [(0, eZ.m)(fZ) && (0, nZ.jsx)(XZ.d, {
+           name: fZ
+         }), !(0, eZ.m)(fZ) && (0, nZ.jsx)(dZ.d, {
+           itemName: fZ,
+           amount: 0
```

#### 15. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L225-L237` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L162-L163) · [Before (L225-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L225-L237)

```diff
-         kind: rt,
-         product: Bt,
-         statusAction: Nt,
-         form: Lt,
-         assets: Yt,
-         skuFollowsName: dt,
-         iconFollowsName: xt,
-         showCode: nt,
-         problemOf: Ut,
-         update: it,
-         showProblem: Wt,
-         onSkuTyped: ft,
-         onPickIcon: Kt
+         prompt: fZ,
+         price: QZ
```

#### 16. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L243-L246` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L166-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L166-L171) · [Before (L243-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L243-L246)

```diff
-         className: "CreatorProductEditorForm",
-         children: [null !== Bt && (0, ct.jsx)(ot.i, {
-           product: Bt,
-           action: Nt
+         className: qZ()("PremiumCurrencyPurchaseCard", {
+           CreatorPurchaseCardPriced: Boolean(QZ)
+         }),
+         children: [(0, nZ.jsx)(HZ, {
+           icon: fZ.icon,
+           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
```

#### 17. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L248-L347` → after: `L173-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L173-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L173-L178) · [Before (L248-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L248-L347)

```diff
-           className: "CreatorProductEditorTop",
-           "data-pad-initial-area": !0,
-           children: [(0, ct.jsxs)(Dt.X, {
-             className: "CreatorProductEditorIcon",
-             ariaLabel: Zt("creatorMonetise:iconChange"),
-             onClick: Kt,
-             children: [(0, ct.jsx)(jt.c, {
-               name: Lt.icon,
-               assets: Yt
-             }), (0, ct.jsx)("span", {
-               className: "CreatorProductEditorIconLabel",
-               children: (0, ct.jsx)(gt.b, {
-                 name: "pen"
-               })
-             })]
-           }), (0, ct.jsx)(st.g, {
- ... (84 more removed lines; see GitHub link above)
+           className: "PremiumCurrencyPurchaseCardText",
+           children: [(0, nZ.jsx)("b", {
+             children: fZ.name
+           }), "" !== fZ.description && (0, nZ.jsx)("span", {
+             className: "CreatorPurchaseDescription",
+             children: fZ.description
```

#### 18. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L349-L355` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L180) · [Before (L349-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L349-L355)

```diff
-         }), nt && (0, ct.jsx)(st.g, {
-           label: Zt("creatorMonetise:codeLabel"),
-           children: (0, ct.jsx)(lt, {
-             kind: rt,
-             sku: Lt.sku
-           })
-         })]
+         }), QZ]
```

#### 19. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L361-L366` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L186-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L186-L187) · [Before (L361-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L361-L366)

```diff
-         kind: rt,
-         price: Bt,
-         locked: kt,
-         problem: Nt,
-         onChange: gt,
-         onBlur: Lt
+         hint: fZ,
+         label: QZ
```

#### 20. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L368-L391` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L189-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L189-L197) · [Before (L368-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L368-L391)

```diff
-       const {
-         t: Yt
-       } = (0, St.B)();
-       return (0, ct.jsx)(st.g, {
-         label: Yt(`creatorMonetise:priceLabel_${rt}`),
-         caption: Yt(kt ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${rt}`, pt.h),
-         problem: Nt,
-         children: (0, ct.jsxs)("div", {
-           className: "CreatorProductEditorPrice",
-           children: [(0, ct.jsx)(et.e, {
-             kind: rt
-           }), kt && (0, ct.jsx)("div", {
-             className: "CreatorProductEditorPriceLocked",
-             children: Bt
-           }), !kt && (0, ct.jsx)(ht.e, {
-             className: "CreatorProductEditorInput",
- ... (8 more removed lines; see GitHub link above)
+       return (0, nZ.jsxs)(nZ.Fragment, {
+         children: [(0, nZ.jsx)("div", {
+           className: "CreatorPurchaseHint",
+           children: fZ
+         }), (0, nZ.jsx)(zZ.k, {
+           loading: !0,
+           className: "CreatorPurchaseWait",
+           children: QZ
+         })]
```

#### 21. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L400-L405` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L203-L204) · [Before (L400-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L400-L405)

```diff
-         kind: rt,
-         game: Bt,
-         product: Nt,
-         assets: gt,
-         onSaved: Lt,
-         close: Yt
+         messageKey: fZ,
+         onRetry: QZ
```

#### 22. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L407-L556` → after: `L206-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L206-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L206-L219) · [Before (L407-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L407-L556)

```diff
-       const {
-         t: dt
-       } = (0, St.B)(), {
-         userContext: xt
-       } = (0, ft.e)(), nt = null === Nt, [Ut, Mt] = (0, kt.useState)((() => null === Nt ? (0, pt.x)(rt) : (0, pt.d)(Nt))), [it, Zt] = (0, kt.useState)(new Set), [Xt, Qt] = (0, kt.useState)(!1), [wt, ht] = (0, kt.useState)(!1), [Ot, jt] = (0, kt.useState)(!1), [bt, mt] = (0, kt.us … [truncated]
-       (0, kt.useEffect)((() => {
-         if (nt) return (0, Kt.c)((() => {
-           (0, Pt.e)()
-         }))
-       }), [nt]);
-       const Tt = (0, pt.l)(rt, Ut, nt ? Bt.products : null),
-         ut = Object.keys(Tt).length > 0,
-         Jt = (0, pt.r)(Nt, Ut),
-         At = tt => {
-           Vt(null), Mt((rt => ({
-             ...rt,
- ... (134 more removed lines; see GitHub link above)
+       return (0, nZ.jsx)(SZ.c, {
+         messageKey: fZ,
+         retry: QZ,
+         unwrapped: !0,
+         noticeClassName: "CreatorPurchaseNotice",
+         buttonClassName: "CreatorPurchaseRetry",
+         padDefaultFocus: !0
+       })
+     }
+ 
+     function VZ() {
+       return (0, nZ.jsx)("div", {
+         className: "CreatorPurchaseBundlesLoading",
+         children: (0, nZ.jsx)(EZ.d, {})
```

#### 23. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L564` → after: `L225-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L225-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L225-L229) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L564)

```diff
-         Xp: rt
+         ending: {
+           messageKey: fZ,
+           tone: QZ
+         },
+         item: aZ
```

#### 24. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L568-L587` → after: `L233-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L233-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L233-L240) · [Before (L568-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L568-L587)

```diff
-       } = (0, St.B)();
-       return (0, ct.jsxs)(it.d, {
-         level: 2,
-         surface: "card",
-         className: "CreatorProductEmpty",
-         children: [(0, ct.jsx)("ol", {
-           className: "CreatorProductEmptySteps",
-           children: rr.map(((tt, rt) => (0, ct.jsxs)("li", {
-             children: [(0, ct.jsx)("span", {
-               className: "CreatorProductEmptyStepNumber",
-               children: rt + 1
-             }), Bt(`creatorMonetise:${tt}`)]
-           }, tt)))
-         }), (0, ct.jsxs)(Dt.l, {
-           className: "CreatorProductEmptyAdd",
-           onClick: rt,
- ... (4 more removed lines; see GitHub link above)
+       } = (0, IZ.J)();
+       return (0, nZ.jsx)("div", {
+         className: qZ()("CreatorPurchaseNotice", {
+           CreatorPurchaseFailed: "failed" === QZ
+         }),
+         children: sZ(fZ, {
+           item: aZ
+         })
```

#### 25. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L594-L601` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L247-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L247-L251) · [Before (L594-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L594-L601)

```diff
-         kind: Bt,
-         game: Nt,
-         countBySku: Lt,
-         assets: Yt,
-         canEdit: dt,
-         isDeveloper: xt,
-         onProduct: nt,
-         onDeleted: Ut
+         shortBy: QZ,
+         source: aZ,
+         onPaid: sZ,
+         onLogIn: GZ,
+         onOpenStore: pZ
```

#### 26. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L605-L646` → after: `L255-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L255-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L255-L274) · [Before (L605-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L605-L646)

```diff
-       } = (0, St.B)(), [Wt, ft] = (0, kt.useState)(void 0), Kt = (0, kt.useMemo)((() => (0, Gt.z)(Nt.products.filter((tt => tt.kind === Bt)))), [Nt.products, Bt]), Zt = Kt.filter((tt => "approved" === tt.status || "pendingReview" === tt.status)).length >= Mt.k[Bt], Xt = dt && "pr … [truncated]
-         ft(tt)
-       }), []), wt = (0, kt.useCallback)((() => {
-         ft(null)
-       }), []), ht = (0, kt.useCallback)((() => {
-         ft(void 0)
-       }), []), Ot = void 0 === Wt || null === Wt ? null : null !== (rt = Kt.find((tt => tt.sku === Wt))) && void 0 !== rt ? rt : null;
-       return (0, ct.jsxs)("section", {
-         className: "StudioMonetiseSection",
-         children: [(0, ct.jsxs)("div", {
-           className: "CreatorProductListHead",
-           children: [(0, ct.jsxs)("div", {
-             className: "CreatorProductListTitle",
-             children: [(0, ct.jsxs)("h2", {
-               className: "StudioMonetiseSectionTitle",
-               children: [(0, ct.jsx)(et.e, {
- ... (26 more removed lines; see GitHub link above)
+       } = (0, IZ.J)(), {
+         bundles: rZ,
+         loadFailed: NZ,
+         retry: gZ,
+         purchaseUnderWay: CZ,
+         notice: uZ,
+         buyBundle: zZ
+       } = (0, bZ.e)(GZ), [hZ, oZ] = (0, vZ.useState)(null);
+       if (NZ) return (0, nZ.jsx)(kZ, {
+         messageKey: "homePage:premiumCurrencyBundlesUnavailable",
+         onRetry: gZ
+       });
+       if (!rZ) return (0, nZ.jsx)(VZ, {});
+       const {
+         suggested: JZ,
+         covers: eZ
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L648-L656` → after: `L276-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L276-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L276-L299) · [Before (L648-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L648-L656)

```diff
-             var rt;
-             return (0, ct.jsx)(tr.e, {
-               product: tt,
-               count: null === Lt ? null : null !== (rt = Lt.get(tt.sku)) && void 0 !== rt ? rt : 0,
-               assets: Yt,
-               isDeveloper: xt,
-               onEdit: dt ? Qt : void 0,
-               onProduct: nt,
-               onDeleted: Ut
+             const fZ = ZZ === MZ;
+             return (0, nZ.jsxs)("button", {
+               type: "button",
+               className: qZ()("CreatorPurchaseBundle", {
+                 Selected: fZ
+               }),
+               "aria-pressed": fZ,
+               disabled: CZ,
+               onClick: () => {
+                 oZ(ZZ.sku)
+               },
+               children: [(0, nZ.jsxs)("span", {
+                 className: "CreatorPurchaseBundleGems",
+                 children: [(0, nZ.jsx)(KZ.f, {
+                   amount: ZZ.amount,
+                   className: "CreatorPurchaseBundleAmount"
+ ... (8 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L659-L665` → after: `L302-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L302-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L302-L326) · [Before (L659-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L659-L665)

```diff
-         }), void 0 !== Wt && (null === Wt || null !== Ot) && (0, ct.jsx)(Et, {
-           kind: Bt,
-           game: Nt,
-           product: Ot,
-           assets: Yt,
-           onSaved: nt,
-           close: ht
+         }), eZ && XZ > 0 && (0, nZ.jsx)("div", {
+           className: "CreatorPurchaseHint",
+           children: yZ("creatorPurchase:leftOver", {
+             amount: XZ.toLocaleString()
+           })
+         }), !eZ && (0, nZ.jsx)(LZ.b, {
+           className: "CreatorPurchaseMoreGems",
+           onClick: pZ,
+           children: yZ("creatorPurchase:getMoreGems")
+         }), (0, nZ.jsx)(SZ.b, {
+           notice: uZ,
+           className: "CreatorPurchaseNotice"
+         }), (0, nZ.jsx)(cZ, {
+           loading: CZ,
+           analyticsClick: {
+             id: "creator_purchase.bundle_suggestion",
+ ... (9 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L669-L691` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L330-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L330-L331) · [Before (L669-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L669-L691)

```diff
-     var Sr = Bt(471),
-       Nr = Bt(4354),
-       gr = Bt(9921);
-     const Lr = [{
-         id: "superGems",
-         icon: (0, ct.jsx)(Nr.i, {}),
-         lead: !0
-       }, {
-         id: "members",
-         icon: (0, ct.jsx)(gt.b, {
-           name: "user-group"
-         })
-       }, {
-         id: "coresDelegated",
-         icon: (0, ct.jsx)(Nr.f, {})
-       }],
- ... (7 more removed lines; see GitHub link above)
+     var OZ = QZ(3040),
+       FZ = QZ(39908);
```

#### 30. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L695-L698` → after: `L335-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L335-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L335-L343) · [Before (L695-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L695-L698)

```diff
-         label: rt,
-         icon: Bt,
-         value: kt,
-         lead: St
+         prompt: fZ,
+         buy: QZ,
+         store: aZ,
+         data: sZ,
+         spendable: GZ,
+         shortOutcome: pZ,
+         endings: yZ,
+         gaveUp: rZ,
+         onShort: NZ
```

#### 31. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L700-L705` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L345-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L345-L347) · [Before (L700-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L700-L705)

```diff
-       return (0, ct.jsxs)(it.d, {
-         level: 2,
-         surface: "card",
-         as: "li",
-         className: Xt()("StudioMonetiseSalesStat", {
-           StudioMonetiseSalesStatLead: St
+       const gZ = (0, OZ.b)(),
+         [IZ, CZ] = (0, vZ.useState)({
+           kind: "choose"
```

#### 32. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L707-L714` → after: `L349-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L349-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L349-L432) · [Before (L707-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L707-L714)

```diff
-         children: [(0, ct.jsxs)("span", {
-           className: "StudioMonetiseSalesStatLabel",
-           children: [Bt, rt]
-         }), (0, ct.jsx)("span", {
-           className: "StudioMonetiseSalesStatValue",
-           children: kt
-         })]
-       })
+         KZ = (0, vZ.useCallback)((() => {
+           (async () => {
+             let ZZ;
+             CZ({
+               kind: "buying"
+             });
+             try {
+               ZZ = await QZ(fZ.price)
+             } catch (sZ) {
+               console.error("Creator purchase: sending failed", fZ.sku, sZ), ZZ = "failed"
+             }
+             if ("purchased" !== ZZ) {
+               if (gZ.current) ZZ === pZ ? (await NZ(), gZ.current && CZ({
+                 kind: "choose"
+               })) : CZ({
+                 kind: "ended",
+ ... (68 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L719-L721` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L438-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L438-L441) · [Before (L719-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L719-L721)

```diff
-         state: rt,
-         hasApproved: Bt,
-         earnings: kt
+         prompt: aZ,
+         buy: sZ,
+         onLogIn: GZ,
+         onOpenStore: pZ
```

#### 34. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L725-L770` → after: `L445-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L445-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L445-L492) · [Before (L725-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L725-L770)

```diff
-       } = (0, St.B)(), Lt = "loaded" === rt.status && (rt.data.superGems > 0 || rt.data.bySku.length > 0);
-       return Bt || Lt || "error" === rt.status ? (0, ct.jsxs)("section", {
-         className: "StudioMonetiseSection StudioMonetiseSales",
-         children: [(0, ct.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, ct.jsx)(gt.b, {
-             name: "coins"
-           }), Nt("creatorMonetise:salesTitle")]
-         }), (0, ct.jsx)("ul", {
-           className: "StudioMonetiseSalesStats",
-           children: Lr.map((tt => {
-             let {
-               id: Bt,
-               icon: kt,
-               lead: St
-             } = tt;
- ... (30 more removed lines; see GitHub link above)
+       } = (0, IZ.J)(), rZ = (0, gZ.usePurchasesAllowed)(), NZ = (0, CZ.usePremiumCurrencyWalletState)(), vZ = null !== (fZ = null === (QZ = NZ.data) || void 0 === QZ ? void 0 : QZ.balance) && void 0 !== fZ ? fZ : null, uZ = RZ(CZ.premiumCurrencyWalletStore, {
+         skip: aZ.isTest
+       }), {
+         step: qZ,
+         purchase: zZ,
+         onPaid: hZ
+       } = TZ({
+         prompt: aZ,
+         buy: sZ,
+         store: CZ.premiumCurrencyWalletStore,
+         data: NZ.data,
+         spendable: ZZ => ZZ.balance,
+         shortOutcome: "notEnough",
+         endings: mZ,
+         gaveUp: lZ,
+         onShort: xZ
+ ... (32 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L773-L776` → after: `L501-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L501-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L501-L515) · [Before (L773-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L773-L776)

```diff
-         }), null === kt && (0, ct.jsx)("p", {
-           className: "StudioMonetiseSalesNote",
-           children: Nt("creatorMonetise:earningsPerPlayerNone", {
-             days: Sr.mb
+         }), WZ && (0, nZ.jsx)(cZ, {
+           disabled: JZ,
+           loading: JZ,
+           analyticsClick: {
+             id: "creator_purchase.confirm",
+             value: aZ.sku
+           },
+           onBuy: zZ,
+           children: (0, nZ.jsxs)("span", {
+             className: "PremiumCurrencyPurchaseBuy",
+             children: [yZ("general:buy"), (0, nZ.jsx)("span", {
+               children: "\xb7"
+             }), (0, nZ.jsx)(KZ.f, {
+               amount: aZ.price
+             })]
```

#### 36. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L779` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L526-L527) · [Before (L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L779)

```diff
-       }) : null
+       });
+       var LZ
```

#### 37. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L781` → after: `L529-L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L529-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L529-L545) · [Before (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L781)

```diff
-     const xr = [];
+     var jZ = QZ(2771),
+       BZ = QZ(10487),
+       Zf = QZ(4997),
+       ff = QZ(6129),
+       Qf = QZ(10554),
+       af = QZ(2780),
+       sf = QZ(3237),
+       Gf = QZ(10566),
+       pf = QZ(167),
+       yf = QZ(5511),
+       rf = QZ(5551),
+       Nf = QZ(10492),
+       gf = QZ(10503),
+       If = QZ(10508),
+       Cf = QZ(4459),
+       Kf = QZ(5749),
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L785` → after: `L549-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L549-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L549-L557) · [Before (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L785)

```diff
-         status: rt
+         item: fZ,
+         coresNeeded: QZ,
+         sku: aZ,
+         upgrading: sZ,
+         heldPlan: GZ,
+         noPlan: pZ,
+         tooFewSold: yZ,
+         onPaid: rZ,
+         onLogIn: NZ
```

#### 39. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L789-L792` → after: `L561-L575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L561-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L561-L575) · [Before (L789-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L789-L792)

```diff
-       } = (0, St.B)(), [Nt, Lt] = (0, kt.useState)(!1), Yt = (0, Ut.r)(rt, !0).canAccept, nt = (0, ct.jsxs)(ct.Fragment, {
-         children: [(0, ct.jsx)(gt.b, {
-           name: Ut.o.icon
-         }), Bt(Ut.o.labelKey)]
+       } = (0, IZ.J)(), {
+         plans: CZ,
+         loadFailed: KZ,
+         retry: vZ,
+         purchaseUnderWay: uZ,
+         subscribeHeld: qZ,
+         notice: zZ,
+         subscribePlan: hZ,
+         changePlan: oZ
+       } = (0, gf.c)(NZ, {
+         inPopup: !0
+       }), JZ = (0, If.e)(Nf.m, null !== GZ), bZ = null !== JZ.subscription && JZ.subscription.info.currentPeriodEnd <= Date.now();
+       if (KZ) return (0, nZ.jsx)(kZ, {
+         messageKey: "memberCores:plansLoadFailed",
+         onRetry: vZ
```

#### 40. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L794-L800` → after: `L577-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L577-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L577-L602) · [Before (L794-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L794-L800)

```diff
-       return (0, ct.jsxs)("div", {
-         className: "StudioGameMonetiseEnable",
-         children: [(0, ct.jsx)("p", {
-           children: Bt(null !== rt.agreement ? "creatorMonetise:reacceptLine" : Ut.o.lineKey)
-         }), Yt && (0, ct.jsx)(Dt.l, {
-           onClick: () => {
-             Lt(!0)
+       if (null === CZ || JZ.loading) return (0, nZ.jsx)(VZ, {});
+       if (null !== GZ && bZ) return GZ;
+       const AZ = null === sZ ? (0, Nf.n)(CZ, QZ) : (0, Nf.n)((0, Nf.f)(CZ, sZ.from.levels), sZ.cores);
+       if (null === AZ) return 0 === CZ.length ? pZ : yZ;
+       const WZ = (0, yf.f)(gZ, AZ.pkg, "long"),
+         LZ = 1 === QZ;
+       let eZ = "creatorPurchase:planNeedsBigger";
+       return AZ.cores === QZ && (eZ = LZ ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, nZ.jsxs)(nZ.Fragment, {
+         children: [null === sZ && (0, nZ.jsx)("div", {
+           className: "CreatorPurchaseHint",
+           children: gZ(eZ, {
+             item: fZ,
+             count: QZ,
+             cores: AZ.cores,
+             price: WZ,
+             lock: (0, pf.bb)(jZ.h)
+ ... (10 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L802-L808` → after: `L604-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L604-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L604-L611) · [Before (L802-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L802-L808)

```diff
-           children: nt
-         }), !Yt && (0, ct.jsx)(Dt.l, {
-           to: dt.s.monetise,
-           children: nt
-         }), Nt && (0, ct.jsx)(xt.d, {
-           close: () => {
-             Lt(!1)
+           onBuy: () => {
+             !async function() {
+               const ZZ = function(ZZ) {
+                   return `creatorMembership:${ZZ}`
+                 }(aZ),
+                 fZ = await (null === sZ ? hZ(AZ, ZZ) : oZ(sZ.from, AZ, ZZ));
+               "completed" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind) && rZ()
+             }()
```

#### 42. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L810-L812` → after: `L613-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L613-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L613-L615) · [Before (L810-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L810-L812)

```diff
-           mode: {
-             kind: "accept"
-           }
+           children: gZ(null === sZ ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
+         }), (0, vf.d)() && (0, nZ.jsx)(vf.c, {
+           pkg: AZ.pkg
```

#### 43. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L819-L824` → after: `L623-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L623-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L623-L626) · [Before (L819-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L819-L824)

```diff
-         schematicId: rt,
-         gameName: Bt,
-         published: Yt,
-         earnings: Dt,
-         isOwner: dt,
-         isDeveloper: xt
+         cores: aZ,
+         appStorePlanChange: sZ,
+         tooFewSold: GZ,
+         ...pZ
```

#### 44. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L826-L850` → after: `L628-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L628-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L628-L634) · [Before (L826-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L826-L850)

```diff
-       const {
-         t: nt
-       } = (0, St.B)(), {
-         state: Ut,
-         onProduct: Mt,
-         onDeleted: it
-       } = (0, Rt.A)(rt), Wt = (0, Rt.H)(rt), ft = (0, kt.useMemo)((() => "loaded" === Wt.status ? new Map(Wt.data.bySku.map((tt => {
-         let {
-           sku: rt,
-           count: Bt
-         } = tt;
-         return [rt, Bt]
-       }))) : null), [Wt]), Kt = (0, Nt.d)(), Zt = "loaded" === Ut.status ? Ut.data.products : xr, Xt = (0, kt.useMemo)((() => ({
-         schematicId: rt,
-         name: Bt,
-         published: Yt,
- ... (9 more removed lines; see GitHub link above)
+       const yZ = (0, If.e)(Nf.m, !0),
+         rZ = (0, gf.g)(yZ),
+         NZ = null !== (fZ = null === (QZ = yZ.subscription) || void 0 === QZ ? void 0 : QZ.storePage) && void 0 !== fZ ? fZ : null;
+       if (yZ.loading) return (0, nZ.jsx)(VZ, {});
+       if (yZ.loadFailed && !yZ.loaded) return (0, nZ.jsx)(kZ, {
+         messageKey: "creatorPurchase:planLoadFailed",
+         onRetry: yZ.reload
```

#### 45. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L852-L887` → after: `L636-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L636-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L636-L652) · [Before (L852-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L852-L887)

```diff
-       const Qt = Zt.some((tt => "approved" === tt.status)),
-         wt = xt && !dt && Zt.some((tt => (0, Gt.k)(tt)));
-       return (0, ct.jsxs)(ct.Fragment, {
-         children: [wt && (0, ct.jsx)("div", {
-           className: "StudioMonetiseDevNote SmallTextLight",
-           children: nt("creatorMonetise:devOnly")
-         }), Qt && !Yt && (0, ct.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, ct.jsx)(gt.b, {
-             name: "lock"
-           }), nt("creatorMonetise:gameUnpublished")]
-         }), (0, ct.jsx)(dr, {
-           state: Wt,
-           hasApproved: Qt,
-           earnings: Dt
-         }), (0, ct.jsx)(kr, {
- ... (20 more removed lines; see GitHub link above)
+       if (null === rZ) {
+         const ZZ = sZ && (0, vf.d)() && "appStore" === (null === NZ || void 0 === NZ ? void 0 : NZ.store) ? NZ.url : null;
+         return null === ZZ ? pZ.noPlan : (0, nZ.jsx)(zf, {
+           url: ZZ,
+           cores: aZ,
+           sku: pZ.sku,
+           tooFewSold: GZ
+         })
+       }
+       return (0, nZ.jsx)(uf, {
+         ...pZ,
+         upgrading: {
+           from: rZ,
+           cores: aZ
+         },
+         heldPlan: null,
+ ... (1 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L893` → after: `L658-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L658-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L658-L661) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L893)

```diff
-         ownerDbId: rt
+         url: fZ,
+         cores: QZ,
+         sku: aZ,
+         tooFewSold: sZ
```

#### 47. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L897-L903` → after: `L665-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L665-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L665-L686) · [Before (L897-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L897-L903)

```diff
-       } = (0, St.B)();
-       return (0, ct.jsxs)(Yt.LinkPreserveSearch, {
-         className: "StudioMonetiseLink StudioMonetiseArrowLink",
-         to: (0, At.d)(rt),
-         children: [Bt("creatorMonetise:creatorDashboard"), (0, ct.jsx)(gt.b, {
-           name: "arrow-right"
-         })]
+       } = (0, IZ.J)(), {
+         plans: pZ,
+         loadFailed: rZ,
+         retry: NZ
+       } = (0, gf.c)(yZ.e, {
+         inPopup: !0
+       });
+       return rZ ? (0, nZ.jsx)(kZ, {
+         messageKey: "memberCores:plansLoadFailed",
+         onRetry: NZ
+       }) : null === pZ ? (0, nZ.jsx)(VZ, {}) : null === (0, Nf.n)(pZ, QZ) ? sZ : (0, nZ.jsx)(zZ.U, {
+         className: "CreatorPurchaseMemberCores",
+         analyticsClick: {
+           id: "creator_purchase.store_plan_page",
+           value: aZ
+         },
+ ... (6 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L909-L910` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L711-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L711-L712) · [Before (L909-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L909-L910)

```diff
-         isDeveloper: rt,
-         ...Bt
+         shortfall: fZ,
+         plural: QZ
```

#### 49. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L913-L937` → after: `L715-L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L715-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L715-L808) · [Before (L913-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L913-L937)

```diff
-         t: kt
-       } = (0, St.B)(), Nt = (0, Ut.u)(void 0, {
-         refresh: !0
-       });
-       if ("loading" === Nt.kind) return (0, ct.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, ct.jsx)(Lt.c, {})
-       });
-       if ("error" === Nt.kind) return (0, ct.jsx)("div", {
-         className: "StudioPageMessage",
-         children: kt("creatorMonetise:failedToLoad")
-       });
-       const {
-         tab: gt
-       } = Nt.status;
-       return (0, ct.jsxs)(ct.Fragment, {
- ... (9 more removed lines; see GitHub link above)
+         t: aZ,
+         selectedLanguage: sZ
+       } = (0, IZ.J)(), GZ = of.freeFrom[QZ];
+       return (0, nZ.jsx)("div", {
+         className: "CreatorPurchaseHint",
+         children: aZ(GZ, {
+           memberships: (0, Gf.c)(sZ.code, GZ, fZ.toEnd),
+           date: (0, Qf.b)(sZ.code, GZ, fZ.until)
+         })
+       })
+     }
+ 
+     function Jf(ZZ) {
+       let {
+         shortfall: fZ,
+         price: QZ,
+ ... (78 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L943-L944` → after: `L844-L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L844-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L844-L878) · [Before (L943-L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L943-L944)

```diff
-         isOwner: rt,
-         isDeveloper: Bt,
+         price: fZ,
+         item: QZ
+       } = ZZ;
+       const {
+         t: aZ,
+         selectedLanguage: sZ
+       } = (0, IZ.J)(), GZ = (0, ff.b)(6e4), pZ = 1 === fZ ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
+       return (0, nZ.jsx)("div", {
+         className: "CreatorPurchaseHint",
+         children: aZ(pZ, {
+           count: fZ,
+           item: QZ,
+           date: (0, Qf.b)(sZ.code, pZ, GZ + jZ.h)
+         })
+       })
+     }
+ ... (19 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L948-L955` → after: `L899-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L899-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L899-L1002) · [Before (L948-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L948-L955)

```diff
-         className: "StudioMonetise StudioGameMonetise",
-         children: [rt && (0, ct.jsx)(ir, {
-           ...kt,
-           isDeveloper: Bt
-         }), !rt && (0, ct.jsx)(Ur, {
-           ...kt,
-           isOwner: !1,
-           isDeveloper: Bt
+         className: "PremiumCurrencyPurchase CreatorPurchase",
+         children: [(0, nZ.jsx)(tZ, {
+           title: QZ,
+           aside: null
+         }), (0, nZ.jsx)(PZ, {
+           prompt: fZ,
+           price: !1
+         }), aZ]
+       })
+     }
+ 
+     function Xf(ZZ) {
+       var fZ, QZ;
+       let {
+         prompt: aZ,
+         buy: sZ,
+ ... (88 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L960` → after: `L1382-L1439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1382-L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L1382-L1439) · [Before (L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L960)

```diff
-   9921: (tt, rt, Bt) => {
+   10530: (ZZ, fZ, QZ) => {
+     function aZ(ZZ, fZ) {
+       return ZZ.active.reduce(((ZZ, fZ) => ZZ + fZ.cores), fZ)
+     }
+ 
+     function sZ(ZZ, fZ, QZ) {
+       const sZ = fZ - ZZ.freeCores;
+       if (sZ <= 0) return null;
+       const GZ = aZ(ZZ, fZ);
+       if (ZZ.ownedCores < fZ) return {
+         shortBy: sZ,
+         kind: "ownTooFew",
+         owned: ZZ.ownedCores,
+         delegated: GZ - fZ,
+         upgradeTo: GZ
+       };
+ ... (42 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L962-L964` → after: `L1441-L1449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1441-L1449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L1441-L1449) · [Before (L962-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L962-L964)

```diff
-       e: () => xt,
-       i: () => dt,
-       l: () => Dt
+       c: () => sZ,
+       d: () => pZ,
+       g: () => aZ,
+       i: () => GZ
+     })
+   },
+   39908: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => pZ
```

#### 54. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L966-L971` → after: `L1451-L1453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1451-L1453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L1451-L1453) · [Before (L966-L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L966-L971)

```diff
-     var kt = Bt(9915),
-       St = Bt(778),
-       Nt = Bt(1452),
-       gt = Bt(4354),
-       Lt = Bt(1787),
-       Yt = Bt(1338);
+     var aZ = QZ(74);
+     const sZ = 2e3,
+       GZ = 10;
```

#### 55. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L974-L977` → after: `L1456-L1504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1456-L1504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L1456-L1504) · [Before (L974-L977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L974-L977)

```diff
-       const rt = (0, kt.b)(tt);
-       return 0 === rt ? (0, St.J)(Math.round(tt)) : tt.toLocaleString(void 0, {
-         minimumFractionDigits: rt,
-         maximumFractionDigits: rt
+       let {
+         waiting: fZ,
+         store: QZ,
+         data: pZ,
+         arrived: yZ,
+         onArrived: rZ,
+         onGaveUp: NZ
+       } = ZZ;
+       const gZ = (0, aZ.useRef)({
+         arrived: yZ,
+         onArrived: rZ,
+         onGaveUp: NZ
+       });
+       gZ.current = {
+         arrived: yZ,
+         onArrived: rZ,
+ ... (33 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L980-L986` → after: `L1507-L1664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1507-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L1507-L1664) · [Before (L980-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L980-L986)

```diff
-     const dt = [{
-       id: "superGems",
-       icon: (0, Yt.jsx)(gt.i, {})
-     }, {
-       id: "memberCores",
-       icon: (0, Yt.jsx)(gt.f, {})
-     }];
+   },
+   10566: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => sZ
+     });
+     var aZ = QZ(1509);
+ 
+     function sZ(ZZ, fZ, QZ) {
+       const sZ = (0, aZ.r)(ZZ, fZ),
+         GZ = QZ.map((ZZ => {
+           let {
+             membershipName: fZ,
+             game: QZ
+           } = ZZ;
+           return null === QZ ? fZ : (0, aZ.C)(sZ, "memberCores:membershipInGame", {
+             membership: fZ,
+ ... (142 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L990` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1668-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L1668-L1669) · [Before (L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L990)

```diff
-         earnings: rt
+         subscription: fZ,
+         reload: QZ
```

#### 58. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L993-L1020` → after: `L1781-L1801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1781-L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L1781-L1801) · [Before (L993-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L993-L1020)

```diff
-         t: Bt
-       } = (0, Nt.B)();
-       return null === rt ? (0, Yt.jsx)("td", {
-         children: "-"
-       }) : (0, Yt.jsxs)("td", {
-         className: "StudioLeaderboardEarnings",
-         children: [(0, Yt.jsx)("div", {
-           className: "StudioLeaderboardEarningsTotal",
-           children: Dt(rt.total)
-         }), (0, Yt.jsx)("div", {
-           className: "StudioLeaderboardEarningsParts",
-           children: dt.map((tt => {
-             let {
-               id: kt,
-               icon: St
-             } = tt;
- ... (12 more removed lines; see GitHub link above)
+         userContext: sZ
+       } = (0, yZ.d)(), hZ = (0, NZ.usePurchasesAllowed)(), oZ = fZ && hZ, nZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.placementId) && void 0 !== QZ ? QZ : null, JZ = (0, aZ.useRef)(ZZ);
+       JZ.current = ZZ;
+       const [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.useState)(null), [XZ, dZ] = (0, aZ.useState)(0);
+       (0, aZ.useEffect)((() => {
+         if (!oZ) return;
+         let ZZ = !1;
+         const fZ = () => {
+           (async function(ZZ) {
+             var fZ, QZ;
+             const [aZ, sZ] = await Promise.all([(0, uZ.getBillingClient)().getSubscriptions(), null === ZZ ? [] : (0, vZ.g)(ZZ.placementId)]), GZ = void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.renewalPlacementIdOf) ? void 0 : qZ(aZ, ZZ.entitlementId), pZ = void 0 === GZ … [truncated]
+             return [aZ, null === pZ ? sZ : await (0, vZ.g)(pZ)]
+           })(JZ.current).then((fZ => {
+             let [QZ, aZ] = fZ;
+             ZZ || (bZ({
+               for: sZ,
+ ... (5 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1022-L1023` → after: `L1803-L1889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1803-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/175.js#L1803-L1889) · [Before (L1022-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/175.js#L1022-L1023)

```diff
-         })]
-       })
+         };
+         fZ();
+         const QZ = rZ.e.addRefetchListener("billing", fZ);
+         return () => {
+           ZZ = !0, QZ()
+         }
+       }), [oZ, sZ, nZ, XZ]);
+       const EZ = oZ && null !== ZZ && null !== cZ && cZ.for === sZ,
+         tZ = EZ ? function(ZZ, fZ, QZ, aZ) {
+           var sZ, yZ;
+           const rZ = (0, KZ.b)(ZZ.customerInfo, fZ, aZ),
+             gZ = null === rZ ? void 0 : qZ(ZZ, fZ);
+           if (null === rZ || void 0 === gZ) return null;
+           const [CZ, vZ] = gZ, uZ = (0, NZ.getBillingStore)(), hZ = (0, NZ.getBillingSurface)(), oZ = zZ(vZ), nZ = vZ.store === uZ && null !== (sZ = QZ.find((ZZ => ZZ.productId === oZ))) && void 0 !== sZ ? sZ : null;
+           return {
+             key: CZ,
+ ... (71 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L4)

```diff
-   54987: (tt, rt, Bt) => {
+   43787: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L6)

```diff
-       onCreatorPurchaseGameMessage: () => lr
+       emptyColumnHeight: () => oZ,
+       loadHeatmapSchematic: () => nZ,
+       readSchematicBlocks: () => JZ
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L21` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L10) · [Before (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L8-L21)

```diff
-     var kt = Bt(2571),
-       St = Bt(42338),
-       Nt = Bt(1781),
-       gt = Bt(1938),
-       Lt = Bt(5057),
-       Yt = Bt(3180),
-       Dt = Bt(5817);
-     Bt(4866);
-     var dt = Bt(2662),
-       xt = Bt(1452),
-       nt = Bt(4825),
-       Ut = Bt(4354),
-       Mt = Bt(69),
-       it = Bt(1313),
+     var aZ = QZ(3495),
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L23-L539` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L12-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L12-L14) · [Before (L23-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L23-L539)

```diff
-       ft = Bt(1902);
-     class Kt {
-       constructor(tt, rt) {
-         this.delayMs = tt, this.now = rt, this.readyAt = null, this.pressStartedAt = null
-       }
-       open() {
-         this.readyAt = this.now() + this.delayMs
-       }
-       isReady() {
-         return null !== this.readyAt && this.now() >= this.readyAt
-       }
-       pressStarted() {
-         this.pressStartedAt = this.now()
-       }
-       takeClick() {
-         const tt = this.pressStartedAt;
- ... (501 more removed lines; see GitHub link above)
+       GZ = QZ(3455),
+       pZ = QZ(43789),
+       yZ = QZ(913),
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L541-L1013` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L16-L19) · [Before (L541-L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L541-L1013)

```diff
-       xr = Bt(10280),
-       nr = Bt(10287),
-       Ur = Bt(4310),
-       Mr = Bt(5509),
-       ir = Bt(5229);
- 
-     function Wr(tt) {
-       let {
-         item: rt,
-         coresNeeded: Bt,
-         sku: kt,
-         upgrading: St,
-         heldPlan: Nt,
-         noPlan: gt,
-         tooFewSold: Lt,
-         onPaid: Yt,
- ... (457 more removed lines; see GitHub link above)
+       NZ = QZ(43796);
+     const gZ = [{
+         name: "x",
+         type: "int"
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1015-L1020` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L21-L22) · [Before (L1015-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1015-L1020)

```diff
-         angle: 180,
-         reach: 1.1,
-         delayMs: 0,
-         colour: 1,
-         size: 1.2,
-         spin: -540
+         name: "y",
+         type: "int"
```

#### 7. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1022-L1097` → after: `L24-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L24-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L24-L29) · [Before (L1022-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1022-L1097)

```diff
-         angle: -15,
-         reach: .8,
-         delayMs: 30,
-         colour: 2,
-         size: .8,
-         spin: -360
-       }, {
-         angle: -165,
-         reach: .8,
-         delayMs: 30,
-         colour: 3,
-         size: .8,
-         spin: 360
-       }, {
-         angle: 15,
-         reach: .95,
- ... (60 more removed lines; see GitHub link above)
+         name: "z",
+         type: "int"
+       }],
+       IZ = [{
+         name: "name",
+         type: "string"
```

#### 8. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1099-L1104` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L31-L35) · [Before (L1099-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1099-L1104)

```diff
-         angle: 125,
-         reach: .6,
-         delayMs: 40,
-         colour: 4,
-         size: 1.1,
-         spin: -360
+         name: "startOffset",
+         type: {
+           type: "record",
+           fields: gZ
+         }
```
