# Changed — Bundle Modifications Report (Part 018 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `18 / 123` (**400** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (2882 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1151. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14253-L14255` → after: `L14211-L14213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14211-L14213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14211-L14213) · [Before (L14253-L14255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14253-L14255)

```diff
-         function kK(tt) {
-           const rt = tt => tt.flatMap((tt => [tt.text, ...rt(tt.children)]));
-           return tt.blocks.flatMap((tt => "paragraph" === tt.kind ? [tt.text] : "list" === tt.kind ? rt(tt.items) : []))
+         function Bz(ZZ) {
+           const fZ = ZZ => ZZ.flatMap((ZZ => [ZZ.text, ...fZ(ZZ.children)]));
+           return ZZ.blocks.flatMap((ZZ => "paragraph" === ZZ.kind ? [ZZ.text] : "list" === ZZ.kind ? fZ(ZZ.items) : []))
```

#### 1152. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14258-L14260` → after: `L14216-L14218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14216-L14218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14216-L14218) · [Before (L14258-L14260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14258-L14260)

```diff
-         function SK(tt, rt) {
-           const Bt = (0, qN.i)(rt.toLowerCase());
-           return (0, zN.d)(tt.toLowerCase(), new RegExp(`${Bt}(?![\\w])`), (0, zN.l)("\\w")).length > 0
+         function Zh(ZZ, fZ) {
+           const QZ = (0, TG.e)(fZ.toLowerCase());
+           return (0, RG.h)(ZZ.toLowerCase(), new RegExp(`${QZ}(?![\\w])`), (0, RG.k)("\\w")).length > 0
```

#### 1153. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14263-L14267` → after: `L14221-L14225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14221-L14225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14221-L14225) · [Before (L14263-L14267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14263-L14267)

```diff
-         function NK(tt, rt, Bt) {
-           var kt;
-           const St = tt.filter((tt => SK(rt, tt.from) && SK(rt, tt.to))).sort(((tt, rt) => rt.fromPlayers - tt.fromPlayers)),
-             Nt = null === Bt || "flowStep" !== Bt.kind && "progressStep" !== Bt.kind ? void 0 : tt.find((tt => tt.from === Bt.from && tt.to === Bt.to));
-           return void 0 === Nt || 0 !== St.length && !St.includes(Nt) ? null !== (kt = St[0]) && void 0 !== kt ? kt : null : Nt
+         function fh(ZZ, fZ, QZ) {
+           var aZ;
+           const sZ = ZZ.filter((ZZ => Zh(fZ, ZZ.from) && Zh(fZ, ZZ.to))).sort(((ZZ, fZ) => fZ.fromPlayers - ZZ.fromPlayers)),
+             GZ = null === QZ || "flowStep" !== QZ.kind && "progressStep" !== QZ.kind ? void 0 : ZZ.find((ZZ => ZZ.from === QZ.from && ZZ.to === QZ.to));
+           return void 0 === GZ || 0 !== sZ.length && !sZ.includes(GZ) ? null !== (aZ = sZ[0]) && void 0 !== aZ ? aZ : null : GZ
```

#### 1154. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14270-L14271` → after: `L14228-L14229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14228-L14229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14228-L14229) · [Before (L14270-L14271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14270-L14271)

```diff
-         function gK(tt) {
-           return tt < 100 ? Math.max(10, 10 * Math.round(tt / 10)) : Number(tt.toPrecision(2))
+         function Qh(ZZ) {
+           return ZZ < 100 ? Math.max(10, 10 * Math.round(ZZ / 10)) : Number(ZZ.toPrecision(2))
```

#### 1155. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14274-L14275` → after: `L14232-L14233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14232-L14233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14232-L14233) · [Before (L14274-L14275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14274-L14275)

```diff
-         function LK(tt) {
-           return tt < 1e3 ? Math.round(tt) : Number(tt.toPrecision(2))
+         function ah(ZZ) {
+           return ZZ < 1e3 ? Math.round(ZZ) : Number(ZZ.toPrecision(2))
```

#### 1156. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14278-L14280` → after: `L14236-L14238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14236-L14238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14236-L14238) · [Before (L14278-L14280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14278-L14280)

```diff
-         function YK(tt, rt) {
-           const Bt = Math.max(of, null === rt ? 0 : (rt - tt) * ef);
-           return Math.min(99, Math.round(tt + Bt))
+         function sh(ZZ, fZ) {
+           const QZ = Math.max(Dz, null === fZ ? 0 : (fZ - ZZ) * Yz);
+           return Math.min(99, Math.round(ZZ + QZ))
```

#### 1157. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14283-L14284` → after: `L14241-L14242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14241-L14242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14241-L14242) · [Before (L14283-L14284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14283-L14284)

```diff
-         function DK(tt, rt, Bt) {
-           return tt + Math.max(tt * Hf, null === rt ? 0 : (rt - tt) * ef, Bt)
+         function Gh(ZZ, fZ, QZ) {
+           return ZZ + Math.max(ZZ * Oz, null === fZ ? 0 : (fZ - ZZ) * Yz, QZ)
```

#### 1158. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14286` → after: `L14244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14244) · [Before (L14286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14286)

```diff
-         const dK = {
+         const ph = {
```

#### 1159. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14297-L14301` → after: `L14255-L14259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14255-L14259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14255-L14259) · [Before (L14297-L14301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14297-L14301)

```diff
-           xK = `(\\d{1,2}|${Object.keys(dK).join("|")})`,
-           nK = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${xK}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${xK}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-           UK = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${xK}[\\s-]*min(?:ute)?s?\\b|\\b${xK}[\\s-]*minute mark\\b`, "i"),
-           MK = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${xK}[\\s-]*min(?:ute)?s?\\b`, "i"),
-           iK = [2, 5, 10, 20, 30];
+           yh = `(\\d{1,2}|${Object.keys(ph).join("|")})`,
+           rh = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${yh}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${yh}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+           Nh = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${yh}[\\s-]*min(?:ute)?s?\\b|\\b${yh}[\\s-]*minute mark\\b`, "i"),
+           gh = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${yh}[\\s-]*min(?:ute)?s?\\b`, "i"),
+           Ih = [2, 5, 10, 20, 30];
```

#### 1160. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14303-L14305` → after: `L14261-L14263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14261-L14263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14261-L14263) · [Before (L14303-L14305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14303-L14305)

```diff
-         function WK(tt) {
-           var rt;
-           return null !== (rt = dK[tt.toLowerCase()]) && void 0 !== rt ? rt : Number(tt)
+         function Ch(ZZ) {
+           var fZ;
+           return null !== (fZ = ph[ZZ.toLowerCase()]) && void 0 !== fZ ? fZ : Number(ZZ)
```

#### 1161. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14308-L14309` → after: `L14266-L14267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14266-L14267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14266-L14267) · [Before (L14308-L14309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14308-L14309)

```diff
-         function fK(tt, rt) {
-           return null === rt || rt * tt < zf ? null : {
+         function Kh(ZZ, fZ) {
+           return null === fZ || fZ * ZZ < kz ? null : {
```

#### 1162. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14311-L14312` → after: `L14269-L14270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14269-L14270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14269-L14270) · [Before (L14311-L14312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14311-L14312)

```diff
-             days: tt,
-             count: gK(rt * tt),
+             days: ZZ,
+             count: Qh(fZ * ZZ),
```

#### 1163. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14317-L14320` → after: `L14275-L14278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14275-L14278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14275-L14278) · [Before (L14317-L14320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14317-L14320)

```diff
-         function KK(tt) {
-           if (tt.length < Ef) return null;
-           const rt = tt.slice(1).reduce(((rt, Bt, kt) => rt + (Bt - tt[kt]) ** 2), 0) / (2 * (tt.length - 1)),
-             Bt = tt.slice(-If);
+         function vh(ZZ) {
+           if (ZZ.length < lz) return null;
+           const fZ = ZZ.slice(1).reduce(((fZ, QZ, aZ) => fZ + (QZ - ZZ[aZ]) ** 2), 0) / (2 * (ZZ.length - 1)),
+             QZ = ZZ.slice(-Tz);
```

#### 1164. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14322-L14324` → after: `L14280-L14282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14280-L14282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14280-L14282) · [Before (L14322-L14324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14322-L14324)

```diff
-             low: Math.min(...Bt),
-             high: Math.max(...Bt),
-             averageMargin: tK * Math.sqrt(rt / If)
+             low: Math.min(...QZ),
+             high: Math.max(...QZ),
+             averageMargin: xz * Math.sqrt(fZ / Tz)
```

#### 1165. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14328-L14329` → after: `L14286-L14287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14286-L14287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14286-L14287) · [Before (L14328-L14329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14328-L14329)

```diff
-         function ZK(tt, rt) {
-           return null === tt || tt <= 0 || tt * If < zf ? null : null !== rt ? {
+         function uh(ZZ, fZ) {
+           return null === ZZ || ZZ <= 0 || ZZ * Tz < kz ? null : null !== fZ ? {
```

#### 1166. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14331` → after: `L14289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14289) · [Before (L14331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14331)

```diff
-             days: If,
+             days: Tz,
```

#### 1167. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14333-L14334` → after: `L14291-L14292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14291-L14292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14291-L14292) · [Before (L14333-L14334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14333-L14334)

```diff
-               low: rt.low,
-               high: rt.high
+               low: fZ.low,
+               high: fZ.high
```

#### 1168. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14338` → after: `L14296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14296) · [Before (L14338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14338)

```diff
-             days: Math.min(If, Math.max(vf, Math.ceil(zf / tt))),
+             days: Math.min(Tz, Math.max(Fz, Math.ceil(kz / ZZ))),
```

#### 1169. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14343-L14353` → after: `L14301-L14311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14301-L14311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14301-L14311) · [Before (L14343-L14353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14343-L14353)

```diff
-         function XK(tt, rt) {
-           var Bt, kt;
-           const St = (null !== tt && void 0 !== tt ? tt : "").split("\n").filter((tt => "" !== tt.trim())),
-             Nt = 1 === St.length ? (0, QD.j)(St[0]) : null;
-           if (null === Nt || null === rt) return null;
-           let gt = Nt.path,
-             Lt = null !== (Bt = rt.get(gt)) && void 0 !== Bt ? Bt : null;
-           if (null === Lt && !gt.includes(".")) {
-             const tt = [...rt].filter((tt => {
-               let [rt] = tt;
-               return rt.endsWith(`.${Nt.path}`)
+         function qh(ZZ, fZ) {
+           var QZ, aZ;
+           const sZ = (null !== ZZ && void 0 !== ZZ ? ZZ : "").split("\n").filter((ZZ => "" !== ZZ.trim())),
+             GZ = 1 === sZ.length ? (0, SN.l)(sZ[0]) : null;
+           if (null === GZ || null === fZ) return null;
+           let pZ = GZ.path,
+             yZ = null !== (QZ = fZ.get(pZ)) && void 0 !== QZ ? QZ : null;
+           if (null === yZ && !pZ.includes(".")) {
+             const ZZ = [...fZ].filter((ZZ => {
+               let [fZ] = ZZ;
+               return fZ.endsWith(`.${GZ.path}`)
```

#### 1170. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14355` → after: `L14313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14313) · [Before (L14355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14355)

```diff
-             gt = 1 === tt.length ? tt[0][0] : gt, Lt = 1 === tt.length ? tt[0][1] : null
+             pZ = 1 === ZZ.length ? ZZ[0][0] : pZ, yZ = 1 === ZZ.length ? ZZ[0][1] : null
```

#### 1171. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14357-L14360` → after: `L14315-L14318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14315-L14318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14315-L14318) · [Before (L14357-L14360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14357-L14360)

```diff
-           const Yt = null === Lt ? null : null === (kt = (0, QD.j)(Lt)) || void 0 === kt ? void 0 : kt.value,
-             Dt = tt => tt.replace(/\s+/g, "");
-           if (null === Lt || void 0 === Yt || null === Yt || Dt(Yt) === Dt(Nt.value)) return null;
-           const dt = gt.lastIndexOf(".");
+           const rZ = null === yZ ? null : null === (aZ = (0, SN.l)(yZ)) || void 0 === aZ ? void 0 : aZ.value,
+             NZ = ZZ => ZZ.replace(/\s+/g, "");
+           if (null === yZ || void 0 === rZ || null === rZ || NZ(rZ) === NZ(GZ.value)) return null;
+           const gZ = pZ.lastIndexOf(".");
```

#### 1172. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14362-L14363` → after: `L14320-L14321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14320-L14321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14320-L14321) · [Before (L14362-L14363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14362-L14363)

```diff
-             line: Lt,
-             inside: -1 === dt ? null : gt.slice(0, dt)
+             line: yZ,
+             inside: -1 === gZ ? null : pZ.slice(0, gZ)
```

#### 1173. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14367-L14372` → after: `L14325-L14330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14325-L14330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14325-L14330) · [Before (L14367-L14372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14367-L14372)

```diff
-         function QK(tt) {
-           var rt, Bt;
-           const kt = null === tt ? null : null !== (rt = null !== (Bt = (0, zN.d)(tt, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, zN.l)("\\w.,"))[0]) && void 0 !== Bt ? Bt : (0, zN.d)(tt, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === kt ? null : {
-             now: Number(kt[1].replace(/,/g, "")),
-             target: Number(kt[2].replace(/,/g, ""))
+         function zh(ZZ) {
+           var fZ, QZ;
+           const aZ = null === ZZ ? null : null !== (fZ = null !== (QZ = (0, RG.h)(ZZ, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, RG.k)("\\w.,"))[0]) && void 0 !== QZ ? QZ : (0, RG.h)(ZZ, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
+           return null === aZ ? null : {
+             now: Number(aZ[1].replace(/,/g, "")),
+             target: Number(aZ[2].replace(/,/g, ""))
```

#### 1174. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14376-L14377` → after: `L14334-L14335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14334-L14335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14334-L14335) · [Before (L14376-L14377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14376-L14377)

```diff
-         function wK(tt) {
-           return "playersStillPlaying" === tt ? "sessionDropoff" : tt
+         function hh(ZZ) {
+           return "playersStillPlaying" === ZZ ? "sessionDropoff" : ZZ
```

#### 1175. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14380-L14382` → after: `L14338-L14340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14338-L14340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14338-L14340) · [Before (L14380-L14382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14380-L14382)

```diff
-         function hK(tt, rt, Bt, kt) {
-           let St = null;
-           if (null !== rt) St = wK(rt.statKey) === wK(Bt) ? QK(rt.change) : null;
+         function oh(ZZ, fZ, QZ, aZ) {
+           let sZ = null;
+           if (null !== fZ) sZ = hh(fZ.statKey) === hh(QZ) ? zh(fZ.change) : null;
```

#### 1176. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14384-L14404` → after: `L14342-L14362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14342-L14362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14342-L14362) · [Before (L14384-L14404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14384-L14404)

```diff
-             var Nt;
-             const rt = kK(tt).find((tt => /\b(check|target|aim)\b/i.test(tt) && null !== QK(tt)));
-             St = null !== (Nt = QK(tt.target)) && void 0 !== Nt ? Nt : QK(null !== rt && void 0 !== rt ? rt : null)
-           }
-           return null === St || ! function(tt, rt) {
-             return Math.abs(tt - rt) <= (rt >= 10 ? Math.max(.5, .01 * rt) : .05) + 1e-9
-           }(St.now, kt) || St.target <= kt ? null : St.target
-         }
- 
-         function OK(tt, rt, Bt, kt) {
-           var St, Nt, gt;
-           const Lt = function(tt, rt) {
-             const Bt = null === tt.target ? void 0 : BK(tt.target)[0];
-             if (void 0 !== Bt) return Bt;
-             if (null !== rt) return rt.statKey;
-             const kt = kK(tt).find((tt => /\b(check|target|aim)\b/i.test(tt) && BK(tt).length > 0));
- ... (5 more removed lines; see GitHub link above)
+             var GZ;
+             const fZ = Bz(ZZ).find((ZZ => /\b(check|target|aim)\b/i.test(ZZ) && null !== zh(ZZ)));
+             sZ = null !== (GZ = zh(ZZ.target)) && void 0 !== GZ ? GZ : zh(null !== fZ && void 0 !== fZ ? fZ : null)
+           }
+           return null === sZ || ! function(ZZ, fZ) {
+             return Math.abs(ZZ - fZ) <= (fZ >= 10 ? Math.max(.5, .01 * fZ) : .05) + 1e-9
+           }(sZ.now, aZ) || sZ.target <= aZ ? null : sZ.target
+         }
+ 
+         function nh(ZZ, fZ, QZ, aZ) {
+           var sZ, GZ, pZ;
+           const yZ = function(ZZ, fZ) {
+             const QZ = null === ZZ.target ? void 0 : jz(ZZ.target)[0];
+             if (void 0 !== QZ) return QZ;
+             if (null !== fZ) return fZ.statKey;
+             const aZ = Bz(ZZ).find((ZZ => /\b(check|target|aim)\b/i.test(ZZ) && jz(ZZ).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1177. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14407-L14426` → after: `L14365-L14384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14365-L14384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14365-L14384) · [Before (L14407-L14426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14407-L14426)

```diff
-                 var St, Nt, gt;
-                 const tt = kt.sessions;
-                 if (null === tt) return null;
-                 const Bt = function(tt) {
-                     var rt;
-                     if (null === tt) return null;
-                     if (/\bfirst minute\b/i.test(tt)) return 1;
-                     const Bt = tt.replace(/\[\[[^\]]*\]\]/g, ""),
-                       kt = null !== (rt = (0, zN.d)(Bt, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, zN.l)("\\w."))[0]) && void 0 !== rt ? rt : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(Bt);
-                     return null === kt ? null : Number(kt[1])
-                   }(rt.target),
-                   Lt = null === Bt ? function(tt, rt) {
-                     var Bt;
-                     if (null === tt) return null;
-                     const kt = tt => tt >= 1 && void 0 !== rt[tt],
-                       St = MK.exec(tt);
- ... (4 more removed lines; see GitHub link above)
+                 var sZ, GZ, pZ;
+                 const ZZ = aZ.sessions;
+                 if (null === ZZ) return null;
+                 const QZ = function(ZZ) {
+                     var fZ;
+                     if (null === ZZ) return null;
+                     if (/\bfirst minute\b/i.test(ZZ)) return 1;
+                     const QZ = ZZ.replace(/\[\[[^\]]*\]\]/g, ""),
+                       aZ = null !== (fZ = (0, RG.h)(QZ, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, RG.k)("\\w."))[0]) && void 0 !== fZ ? fZ : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(QZ);
+                     return null === aZ ? null : Number(aZ[1])
+                   }(fZ.target),
+                   yZ = null === QZ ? function(ZZ, fZ) {
+                     var QZ;
+                     if (null === ZZ) return null;
+                     const aZ = ZZ => ZZ >= 1 && void 0 !== fZ[ZZ],
+                       sZ = gh.exec(ZZ);
+ ... (4 more added lines; see GitHub link above)
```

#### 1178. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14430-L14437` → after: `L14388-L14395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14388-L14395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14388-L14395) · [Before (L14430-L14437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14430-L14437)

```diff
-                     for (const Lt of nK) {
-                       const rt = Lt.exec(tt);
-                       if (null !== rt) {
-                         const tt = WK(rt[1]),
-                           Bt = iK.find((rt => rt > tt && kt(rt)));
-                         return void 0 === Bt ? null : {
-                           minutes: Bt,
-                           after: tt
+                     for (const yZ of rh) {
+                       const fZ = yZ.exec(ZZ);
+                       if (null !== fZ) {
+                         const ZZ = Ch(fZ[1]),
+                           QZ = Ih.find((fZ => fZ > ZZ && aZ(fZ)));
+                         return void 0 === QZ ? null : {
+                           minutes: QZ,
+                           after: ZZ
```

#### 1179. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14441-L14444` → after: `L14399-L14402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14399-L14402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14399-L14402) · [Before (L14441-L14444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14441-L14444)

```diff
-                     const Nt = UK.exec(tt),
-                       gt = null === Nt ? null : WK(null !== (Bt = Nt[1]) && void 0 !== Bt ? Bt : Nt[2]);
-                     return null !== gt && kt(gt) ? {
-                       minutes: gt,
+                     const GZ = Nh.exec(ZZ),
+                       pZ = null === GZ ? null : Ch(null !== (QZ = GZ[1]) && void 0 !== QZ ? QZ : GZ[2]);
+                     return null !== pZ && aZ(pZ) ? {
+                       minutes: pZ,
```

#### 1180. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14447-L14452` → after: `L14405-L14410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14405-L14410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14405-L14410) · [Before (L14447-L14452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14447-L14452)

```diff
-                   }(rt.title, tt.percents) : null,
-                   Yt = null !== (St = null !== Bt && void 0 !== Bt ? Bt : null === Lt || void 0 === Lt ? void 0 : Lt.minutes) && void 0 !== St ? St : "dropoff" === (null === (Nt = kt.problem) || void 0 === Nt ? void 0 : Nt.kind) ? kt.problem.minute : gr.i,
-                   Dt = tt.percents[Yt],
-                   dt = fK(tt.days, kt.dailyPlays);
-                 return void 0 === Dt || Yt < 1 || null === dt ? null : {
-                   measure: null === Lt || null === Lt.after ? {
+                   }(fZ.title, ZZ.percents) : null,
+                   rZ = null !== (sZ = null !== QZ && void 0 !== QZ ? QZ : null === yZ || void 0 === yZ ? void 0 : yZ.minutes) && void 0 !== sZ ? sZ : "dropoff" === (null === (GZ = aZ.problem) || void 0 === GZ ? void 0 : GZ.kind) ? aZ.problem.minute : Gf.j,
+                   NZ = ZZ.percents[rZ],
+                   gZ = Kh(ZZ.days, aZ.dailyPlays);
+                 return void 0 === NZ || rZ < 1 || null === gZ ? null : {
+                   measure: null === yZ || null === yZ.after ? {
```

#### 1181. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14454` → after: `L14412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14412) · [Before (L14454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14454)

```diff
-                     minutes: Yt
+                     minutes: rZ
```

#### 1182. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14457-L14458` → after: `L14415-L14416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14415-L14416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14415-L14416) · [Before (L14457-L14458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14457-L14458)

```diff
-                     minutes: Yt,
-                     after: Lt.after
+                     minutes: rZ,
+                     after: yZ.after
```

#### 1183. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14460-L14462` → after: `L14418-L14420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14418-L14420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14418-L14420) · [Before (L14460-L14462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14460-L14462)

```diff
-                   now: Math.round(Dt),
-                   helped: YK(Dt, null !== (gt = tt.typicalPercents[Yt]) && void 0 !== gt ? gt : null),
-                   wait: dt
+                   now: Math.round(NZ),
+                   helped: sh(NZ, null !== (pZ = ZZ.typicalPercents[rZ]) && void 0 !== pZ ? pZ : null),
+                   wait: gZ
```

#### 1184. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14466-L14471` → after: `L14424-L14429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14424-L14429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14424-L14429) · [Before (L14466-L14471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14466-L14471)

```diff
-                 const tt = NK(kt.flowSteps, Bt, kt.problem);
-                 if (null === tt || tt.fromPlayers < lf) return null;
-                 const rt = function(tt, rt, Bt) {
-                     const kt = Math.max(rt.fromPlayers, ...tt.filter((tt => tt.group === rt.group)).map((tt => tt.fromPlayers)));
-                     return null === Bt || Bt <= 0 || kt <= Bt ? {
-                       players: rt.fromPlayers,
+                 const ZZ = fh(aZ.flowSteps, QZ, aZ.problem);
+                 if (null === ZZ || ZZ.fromPlayers < Vz) return null;
+                 const fZ = function(ZZ, fZ, QZ) {
+                     const aZ = Math.max(fZ.fromPlayers, ...ZZ.filter((ZZ => ZZ.group === fZ.group)).map((ZZ => ZZ.fromPlayers)));
+                     return null === QZ || QZ <= 0 || aZ <= QZ ? {
+                       players: fZ.fromPlayers,
```

#### 1185. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14474` → after: `L14432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14432) · [Before (L14474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14474)

```diff
-                       players: rt.fromPlayers * Bt / kt,
+                       players: fZ.fromPlayers * QZ / aZ,
```

#### 1186. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14477-L14479` → after: `L14435-L14437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14435-L14437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14435-L14437) · [Before (L14477-L14479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14477-L14479)

```diff
-                   }(kt.flowSteps, tt, kt.weeklyPlayers),
-                   St = rt.isScaled && rt.players < 100 ? Math.round(rt.players) : gK(rt.players),
-                   Nt = {
+                   }(aZ.flowSteps, ZZ, aZ.weeklyPlayers),
+                   sZ = fZ.isScaled && fZ.players < 100 ? Math.round(fZ.players) : Qh(fZ.players),
+                   GZ = {
```

#### 1187. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14481-L14482` → after: `L14439-L14440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14439-L14440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14439-L14440) · [Before (L14481-L14482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14481-L14482)

```diff
-                     days: Gf,
-                     count: St,
+                     days: Rz,
+                     count: sZ,
```

#### 1188. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14488-L14490` → after: `L14446-L14448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14446-L14448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14446-L14448) · [Before (L14488-L14490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14488-L14490)

```diff
-                     from: tt.from,
-                     to: tt.to,
-                     isOrLater: tt.isOrLater
+                     from: ZZ.from,
+                     to: ZZ.to,
+                     isOrLater: ZZ.isOrLater
```

#### 1189. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14492-L14494` → after: `L14450-L14452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14450-L14452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14450-L14452) · [Before (L14492-L14494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14492-L14494)

```diff
-                   now: Math.round(tt.share),
-                   helped: YK(tt.share, PK(kt.flowSteps, tt)),
-                   wait: Nt
+                   now: Math.round(ZZ.share),
+                   helped: sh(ZZ.share, ch(aZ.flowSteps, ZZ)),
+                   wait: GZ
```

#### 1190. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14498-L14502` → after: `L14456-L14460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14456-L14460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14456-L14460) · [Before (L14498-L14502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14498-L14502)

```diff
-                 const tt = NK(kt.progressSteps, Bt, kt.problem);
-                 if (null === tt || tt.fromPlayers < lf) return null;
-                 const rt = YK(tt.share, PK(kt.progressSteps, tt)),
-                   St = null !== kt.weeklyPlayers ? 2 * kt.weeklyPlayers / Gf : null === kt.dailyPlays ? 1 / 0 : 2 * kt.dailyPlays,
-                   Nt = gK(Math.max(zf, Math.min(.1 * tt.fromPlayers, St)));
+                 const ZZ = fh(aZ.progressSteps, QZ, aZ.problem);
+                 if (null === ZZ || ZZ.fromPlayers < Vz) return null;
+                 const fZ = sh(ZZ.share, ch(aZ.progressSteps, ZZ)),
+                   sZ = null !== aZ.weeklyPlayers ? 2 * aZ.weeklyPlayers / Rz : null === aZ.dailyPlays ? 1 / 0 : 2 * aZ.dailyPlays,
+                   GZ = Qh(Math.max(kz, Math.min(.1 * ZZ.fromPlayers, sZ)));
```

#### 1191. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14506-L14509` → after: `L14464-L14467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14464-L14467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14464-L14467) · [Before (L14506-L14509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14506-L14509)

```diff
-                     from: tt.from,
-                     to: tt.to,
-                     fromPlayers: tt.fromPlayers,
-                     toPlayers: tt.toPlayers
+                     from: ZZ.from,
+                     to: ZZ.to,
+                     fromPlayers: ZZ.fromPlayers,
+                     toPlayers: ZZ.toPlayers
```

#### 1192. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14511-L14513` → after: `L14469-L14471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14469-L14471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14469-L14471) · [Before (L14511-L14513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14511-L14513)

```diff
-                   selection: tt.selection,
-                   now: Math.round(tt.share),
-                   helped: rt,
+                   selection: ZZ.selection,
+                   now: Math.round(ZZ.share),
+                   helped: fZ,
```

#### 1193. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14516-L14520` → after: `L14474-L14478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14474-L14478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14474-L14478) · [Before (L14516-L14520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14516-L14520)

```diff
-                     at: tt.from,
-                     players: tt.fromPlayers + Nt,
-                     more: Nt,
-                     helpedAt: tt.to,
-                     helpedPlayers: jK(tt.toPlayers, rt, Nt)
+                     at: ZZ.from,
+                     players: ZZ.fromPlayers + GZ,
+                     more: GZ,
+                     helpedAt: ZZ.to,
+                     helpedPlayers: Jh(ZZ.toPlayers, fZ, GZ)
```

#### 1194. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14525-L14530` → after: `L14483-L14488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14483-L14488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14483-L14488) · [Before (L14525-L14530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14525-L14530)

```diff
-                 var Lt;
-                 const tt = kt.playsPerDay,
-                   rt = KK(kt.dailySeries.plays),
-                   Bt = ZK(kt.dailyPlays, rt);
-                 if (null === tt || null === Bt) return null;
-                 const St = Math.max(DK(tt.now, tt.typical, 1), tt.now + (null !== (Lt = null === rt || void 0 === rt ? void 0 : rt.averageMargin) && void 0 !== Lt ? Lt : 0));
+                 var yZ;
+                 const ZZ = aZ.playsPerDay,
+                   fZ = vh(aZ.dailySeries.plays),
+                   QZ = uh(aZ.dailyPlays, fZ);
+                 if (null === ZZ || null === QZ) return null;
+                 const sZ = Math.max(Gh(ZZ.now, ZZ.typical, 1), ZZ.now + (null !== (yZ = null === fZ || void 0 === fZ ? void 0 : fZ.averageMargin) && void 0 !== yZ ? yZ : 0));
```

#### 1195. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14535-L14538` → after: `L14493-L14496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14493-L14496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14493-L14496) · [Before (L14535-L14538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14535-L14538)

```diff
-                   now: Math.round(tt.now),
-                   helped: St < 1e3 ? Math.round(St) : Number(St.toPrecision(3)),
-                   wait: "days" === Bt.kind && null !== Bt.swing ? {
-                     ...Bt,
+                   now: Math.round(ZZ.now),
+                   helped: sZ < 1e3 ? Math.round(sZ) : Number(sZ.toPrecision(3)),
+                   wait: "days" === QZ.kind && null !== QZ.swing ? {
+                     ...QZ,
```

#### 1196. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14540-L14541` → after: `L14498-L14499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14498-L14499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14498-L14499) · [Before (L14540-L14541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14540-L14541)

```diff
-                       low: LK(Bt.swing.low),
-                       high: LK(Bt.swing.high)
+                       low: ah(QZ.swing.low),
+                       high: ah(QZ.swing.high)
```

#### 1197. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14543` → after: `L14501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14501) · [Before (L14543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14543)

```diff
-                   } : Bt
+                   } : QZ
```

#### 1198. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14547-L14552` → after: `L14505-L14510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14505-L14510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14505-L14510) · [Before (L14547-L14552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14547-L14552)

```diff
-                 var Yt;
-                 const tt = kt.averageSessionMinutes,
-                   rt = KK(kt.dailySeries.sessionMinutes),
-                   Bt = ZK(kt.dailyPlays, rt);
-                 if (null === tt || null === Bt) return null;
-                 const St = tt => Math.round(10 * tt) / 10;
+                 var rZ;
+                 const ZZ = aZ.averageSessionMinutes,
+                   fZ = vh(aZ.dailySeries.sessionMinutes),
+                   QZ = uh(aZ.dailyPlays, fZ);
+                 if (null === ZZ || null === QZ) return null;
+                 const sZ = ZZ => Math.round(10 * ZZ) / 10;
```

#### 1199. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14557-L14560` → after: `L14515-L14518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14515-L14518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14515-L14518) · [Before (L14557-L14560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14557-L14560)

```diff
-                   now: St(tt.now),
-                   helped: St(Math.max(DK(tt.now, tt.typical, .1), tt.now + (null !== (Yt = null === rt || void 0 === rt ? void 0 : rt.averageMargin) && void 0 !== Yt ? Yt : 0))),
-                   wait: "days" === Bt.kind && null !== Bt.swing ? {
-                     ...Bt,
+                   now: sZ(ZZ.now),
+                   helped: sZ(Math.max(Gh(ZZ.now, ZZ.typical, .1), ZZ.now + (null !== (rZ = null === fZ || void 0 === fZ ? void 0 : fZ.averageMargin) && void 0 !== rZ ? rZ : 0))),
+                   wait: "days" === QZ.kind && null !== QZ.swing ? {
+                     ...QZ,
```

#### 1200. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14562-L14563` → after: `L14520-L14521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14520-L14521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14520-L14521) · [Before (L14562-L14563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14562-L14563)

```diff
-                       low: St(Bt.swing.low),
-                       high: St(Bt.swing.high)
+                       low: sZ(QZ.swing.low),
+                       high: sZ(QZ.swing.high)
```

#### 1201. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14565` → after: `L14523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14523) · [Before (L14565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14565)

```diff
-                   } : Bt
+                   } : QZ
```

#### 1202. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14569-L14572` → after: `L14527-L14530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14527-L14530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14527-L14530) · [Before (L14569-L14572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14569-L14572)

```diff
-                 const tt = kt.sessionsPerPlayer,
-                   rt = null === tt ? null : fK(tt.days, kt.dailyPlays);
-                 if (null === tt || null === rt) return null;
-                 const Bt = tt => Math.round(100 * tt) / 100;
+                 const ZZ = aZ.sessionsPerPlayer,
+                   fZ = null === ZZ ? null : Kh(ZZ.days, aZ.dailyPlays);
+                 if (null === ZZ || null === fZ) return null;
+                 const QZ = ZZ => Math.round(100 * ZZ) / 100;
```

#### 1203. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14576` → after: `L14534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14534) · [Before (L14576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14576)

```diff
-                     days: tt.days
+                     days: ZZ.days
```

#### 1204. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14578-L14580` → after: `L14536-L14538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14536-L14538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14536-L14538) · [Before (L14578-L14580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14578-L14580)

```diff
-                   now: Bt(tt.now),
-                   helped: Bt(tt.now + Math.max(.05, null === tt.typical ? 0 : (tt.typical - tt.now) * ef)),
-                   wait: rt
+                   now: QZ(ZZ.now),
+                   helped: QZ(ZZ.now + Math.max(.05, null === ZZ.typical ? 0 : (ZZ.typical - ZZ.now) * Yz)),
+                   wait: fZ
```

#### 1205. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14586-L14590` → after: `L14544-L14548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14544-L14548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14544-L14548) · [Before (L14586-L14590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14586-L14590)

```diff
-           }(Lt, tt, [null !== (St = tt.title) && void 0 !== St ? St : "", ...kK(tt), null !== (Nt = tt.target) && void 0 !== Nt ? Nt : ""].join("\n"), rt);
-           if (null === Yt) return null;
-           const Dt = hK(tt, Bt, Lt, Yt.now);
-           let dt = null === Dt ? Yt.helped : Math.min(Yt.helped, Dt);
-           if (null !== Dt && Dt - dt < (dt - Yt.now) / 2 && (dt = Dt), dt <= Yt.now) return null;
+           }(yZ, ZZ, [null !== (sZ = ZZ.title) && void 0 !== sZ ? sZ : "", ...Bz(ZZ), null !== (GZ = ZZ.target) && void 0 !== GZ ? GZ : ""].join("\n"), fZ);
+           if (null === rZ) return null;
+           const NZ = oh(ZZ, QZ, yZ, rZ.now);
+           let gZ = null === NZ ? rZ.helped : Math.min(rZ.helped, NZ);
+           if (null !== NZ && NZ - gZ < (gZ - rZ.now) / 2 && (gZ = NZ), gZ <= rZ.now) return null;
```

#### 1206. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14592-L14596` → after: `L14550-L14554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14550-L14554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14550-L14554) · [Before (L14592-L14596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14592-L14596)

```diff
-             measure: xt
-           } = Yt, nt = "players" === Yt.wait.kind && "progressStep" === xt.kind ? {
-             ...Yt.wait,
-             helpedPlayers: jK(xt.toPlayers, dt, Yt.wait.more)
-           } : Yt.wait;
+             measure: IZ
+           } = rZ, CZ = "players" === rZ.wait.kind && "progressStep" === IZ.kind ? {
+             ...rZ.wait,
+             helpedPlayers: Jh(IZ.toPlayers, gZ, rZ.wait.more)
+           } : rZ.wait;
```

#### 1207. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14598-L14604` → after: `L14556-L14562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14556-L14562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14556-L14562) · [Before (L14598-L14604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14598-L14604)

```diff
-             statKey: Lt,
-             ...Yt,
-             selection: null !== (gt = Yt.selection) && void 0 !== gt ? gt : null,
-             helped: dt,
-             goal: Dt,
-             wait: nt,
-             undo: XK(tt.code, kt)
+             statKey: yZ,
+             ...rZ,
+             selection: null !== (pZ = rZ.selection) && void 0 !== pZ ? pZ : null,
+             helped: gZ,
+             goal: NZ,
+             wait: CZ,
+             undo: qh(ZZ.code, aZ)
```

#### 1208. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14608-L14609` → after: `L14566-L14567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14566-L14567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14566-L14567) · [Before (L14608-L14609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14608-L14609)

```diff
-         function jK(tt, rt, Bt) {
-           return Math.round(tt + rt / 100 * Bt)
+         function Jh(ZZ, fZ, QZ) {
+           return Math.round(ZZ + fZ / 100 * QZ)
```

#### 1209. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14612-L14618` → after: `L14570-L14576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14570-L14576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14570-L14576) · [Before (L14612-L14618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14612-L14618)

```diff
-         function PK(tt, rt) {
-           return function(tt) {
-             if (0 === tt.length) return null;
-             const rt = [...tt].sort(((tt, rt) => tt - rt)),
-               Bt = Math.floor(rt.length / 2);
-             return rt.length % 2 === 1 ? rt[Bt] : (rt[Bt - 1] + rt[Bt]) / 2
-           }(tt.filter((tt => tt !== rt && tt.group === rt.group && !tt.isBranch && tt.fromPlayers >= lf)).map((tt => tt.share)))
+         function ch(ZZ, fZ) {
+           return function(ZZ) {
+             if (0 === ZZ.length) return null;
+             const fZ = [...ZZ].sort(((ZZ, fZ) => ZZ - fZ)),
+               QZ = Math.floor(fZ.length / 2);
+             return fZ.length % 2 === 1 ? fZ[QZ] : (fZ[QZ - 1] + fZ[QZ]) / 2
+           }(ZZ.filter((ZZ => ZZ !== fZ && ZZ.group === fZ.group && !ZZ.isBranch && ZZ.fromPlayers >= Vz)).map((ZZ => ZZ.share)))
```

#### 1210. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14621-L14622` → after: `L14579-L14580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14579-L14580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14579-L14580) · [Before (L14621-L14622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14621-L14622)

```diff
-         function cK(tt) {
-           return tt.toLocaleString("en-US", {
+         function bh(ZZ) {
+           return ZZ.toLocaleString("en-US", {
```

#### 1211. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14627-L14628` → after: `L14585-L14586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14585-L14586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14585-L14586) · [Before (L14627-L14628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14627-L14628)

```diff
-         function bK(tt, rt) {
-           return 1 === tt ? rt("last 1 minute or more") : `${rt("last")} ${tt} ${rt("minutes or more")}`
+         function Ah(ZZ, fZ) {
+           return 1 === ZZ ? fZ("last 1 minute or more") : `${fZ("last")} ${ZZ} ${fZ("minutes or more")}`
```

#### 1212. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14631` → after: `L14589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14589) · [Before (L14631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14631)

```diff
-         function mK(tt) {
+         function Wh(ZZ) {
```

#### 1213. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14633-L14634` → after: `L14591-L14592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14591-L14592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14591-L14592) · [Before (L14633-L14634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14633-L14634)

```diff
-             stat: tt.statKey,
-             selection: tt.selection
+             stat: ZZ.statKey,
+             selection: ZZ.selection
```

#### 1214. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14638` → after: `L14596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14596) · [Before (L14638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14638)

```diff
-         function yK(tt, rt) {
+         function Sh(ZZ, fZ) {
```

#### 1215. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14640-L14645` → after: `L14598-L14603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14598-L14603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14598-L14603) · [Before (L14640-L14645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14640-L14645)

```diff
-             measure: Bt,
-             now: kt,
-             wait: St
-           } = tt, Nt = "players" === St.kind || 7 === St.days ? rt("in a week") : `${rt("in")} ${St.days} ${rt("days")}`;
-           let gt;
-           switch (Bt.kind) {
+             measure: QZ,
+             now: aZ,
+             wait: sZ
+           } = ZZ, GZ = "players" === sZ.kind || 7 === sZ.days ? fZ("in a week") : `${fZ("in")} ${sZ.days} ${fZ("days")}`;
+           let pZ;
+           switch (QZ.kind) {
```

#### 1216. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14647` → after: `L14605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14605) · [Before (L14647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14647)

```diff
-               gt = [`${rt("if more than")} ${kt} ${rt("in 100")} ${rt("sessions")} ${bK(Bt.minutes,rt)}`];
+               pZ = [`${fZ("if more than")} ${aZ} ${fZ("in 100")} ${fZ("sessions")} ${Ah(QZ.minutes,fZ)}`];
```

#### 1217. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14650-L14654` → after: `L14608-L14612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14608-L14612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14608-L14612) · [Before (L14650-L14654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14650-L14654)

```diff
-               gt = [`${rt("if more players at")} `, {
-                 code: Bt.from
-               }, ` ${rt("reach")} `, {
-                 code: Bt.to
-               }, Bt.isOrLater ? ` ${rt("or a later one")}` : "", ` ${rt("than now")} (${kt} ${rt("in 100")})`];
+               pZ = [`${fZ("if more players at")} `, {
+                 code: QZ.from
+               }, ` ${fZ("reach")} `, {
+                 code: QZ.to
+               }, QZ.isOrLater ? ` ${fZ("or a later one")}` : "", ` ${fZ("than now")} (${aZ} ${fZ("in 100")})`];
```

#### 1218. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14657` → after: `L14615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14615) · [Before (L14657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14657)

```diff
-               gt = [`${rt("if more players at")} ${Bt.from} ${rt("reach")} ${Bt.to} ${rt("than now")} (${kt} ${rt("in 100")})`];
+               pZ = [`${fZ("if more players at")} ${QZ.from} ${fZ("reach")} ${QZ.to} ${fZ("than now")} (${aZ} ${fZ("in 100")})`];
```

#### 1219. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14660` → after: `L14618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14618) · [Before (L14660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14660)

```diff
-               gt = [rt("if most days have more plays than now")];
+               pZ = [fZ("if most days have more plays than now")];
```

#### 1220. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14663` → after: `L14621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14621) · [Before (L14663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14663)

```diff
-               gt = [`${rt("if sessions last longer than now")} (${cK(kt)} ${rt("minutes")})`];
+               pZ = [`${fZ("if sessions last longer than now")} (${bh(aZ)} ${fZ("minutes")})`];
```

#### 1221. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14666-L14689` → after: `L14624-L14647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14624-L14647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14624-L14647) · [Before (L14666-L14689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14666-L14689)

```diff
-               gt = [rt("if players come back more often than now")]
-           }
-           return [`${rt("Check")} `, mK(tt), ` ${Nt}: `, ...gt, `, ${rt("it helped")}.`]
-         }
-         const FK = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
-           pK = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
-           aK = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
- 
-         function sK(tt) {
-           return FK.test(tt) || pK.test(tt) && !aK.test(tt)
-         }
- 
-         function CK(tt) {
-           let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const Bt = tt.steps.filter((tt => sK(tt.text))),
-             kt = new Set(rt ? Bt.slice(1) : Bt);
- ... (8 more removed lines; see GitHub link above)
+               pZ = [fZ("if players come back more often than now")]
+           }
+           return [`${fZ("Check")} `, Wh(ZZ), ` ${GZ}: `, ...pZ, `, ${fZ("it helped")}.`]
+         }
+         const Lh = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+           eh = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+           Mh = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+ 
+         function Xh(ZZ) {
+           return Lh.test(ZZ) || eh.test(ZZ) && !Mh.test(ZZ)
+         }
+ 
+         function dh(ZZ) {
+           let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const QZ = ZZ.steps.filter((ZZ => Xh(ZZ.text))),
+             aZ = new Set(fZ ? QZ.slice(1) : QZ);
+ ... (8 more added lines; see GitHub link above)
```

#### 1222. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14693-L14733` → after: `L14651-L14691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14651-L14691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14651-L14691) · [Before (L14693-L14733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14693-L14733)

```diff
-             ...tt,
-             blocks: Nt,
-             steps: tt.steps.filter(St)
-           }
-         }
-         const VK = vY,
-           TK = 10,
-           uK = 3,
-           JK = 8,
-           AK = /tutorial|onboarding/i,
-           qK = /event|flow|heatmap|order players/i,
-           zK = .15,
-           lK = .1,
-           oK = 3,
-           eK = .25,
-           HK = .1,
- ... (25 more removed lines; see GitHub link above)
+             ...ZZ,
+             blocks: GZ,
+             steps: ZZ.steps.filter(sZ)
+           }
+         }
+         const Eh = ZN,
+           th = 10,
+           ih = 3,
+           Hh = 8,
+           Ph = /tutorial|onboarding/i,
+           Uh = /event|flow|heatmap|order players/i,
+           kh = .15,
+           Vh = .1,
+           Dh = 3,
+           Yh = .25,
+           Oh = .1,
+ ... (25 more added lines; see GitHub link above)
```

#### 1223. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14735` → after: `L14693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14693) · [Before (L14735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14735)

```diff
-               St = (tt, rt) => {
+               sZ = (ZZ, fZ) => {
```

#### 1224. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14737-L14741` → after: `L14695-L14699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14695-L14699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14695-L14699) · [Before (L14737-L14741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14737-L14741)

```diff
-                   from: tZ(tt.from),
-                   to: tZ(tt.to),
-                   isOrLater: tt.isOrLater,
-                   fromPlayers: tt.fromPlayers,
-                   lost: tt.lost,
+                   from: xh(ZZ.from),
+                   to: xh(ZZ.to),
+                   isOrLater: ZZ.isOrLater,
+                   fromPlayers: ZZ.fromPlayers,
+                   lost: ZZ.lost,
```

#### 1225. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14745-L14747` → after: `L14703-L14705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14703-L14705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14703-L14705) · [Before (L14745-L14747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14745-L14747)

```diff
-                   share: tt.share,
-                   players: (Bt = tt.fromPlayers, gt > 0 ? Math.min(Bt, gt) : Bt),
-                   later: rt
+                   share: ZZ.share,
+                   players: (QZ = ZZ.fromPlayers, pZ > 0 ? Math.min(QZ, pZ) : QZ),
+                   later: fZ
```

#### 1226. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14749` → after: `L14707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14707) · [Before (L14749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14749)

```diff
-                 var Bt
+                 var QZ
```

#### 1227. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14751-L14758` → after: `L14709-L14716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14709-L14716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14709-L14716) · [Before (L14751-L14758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14751-L14758)

```diff
-               Lt = [Nt.step, Nt.mostLost, tt.lowestShare].filter((tt => null !== tt && kt.includes(tt)));
-             return [...new Set(Lt)].map((rt => {
-               const Bt = function(tt, rt) {
-                   const Bt = new Set([rt]),
-                     kt = [rt];
-                   for (; kt.length > 0;) {
-                     const rt = kt.shift();
-                     for (const St of tt) St.from !== rt || Bt.has(St.to) || (Bt.add(St.to), kt.push(St.to))
+               yZ = [GZ.step, GZ.mostLost, ZZ.lowestShare].filter((ZZ => null !== ZZ && aZ.includes(ZZ)));
+             return [...new Set(yZ)].map((fZ => {
+               const QZ = function(ZZ, fZ) {
+                   const QZ = new Set([fZ]),
+                     aZ = [fZ];
+                   for (; aZ.length > 0;) {
+                     const fZ = aZ.shift();
+                     for (const sZ of ZZ) sZ.from !== fZ || QZ.has(sZ.to) || (QZ.add(sZ.to), aZ.push(sZ.to))
```

#### 1228. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14760-L14763` → after: `L14718-L14721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14718-L14721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14718-L14721) · [Before (L14760-L14763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14760-L14763)

```diff
-                   return Bt
-                 }(tt.steps, rt.to),
-                 Nt = kt.filter((tt => tt !== rt && Bt.has(tt.from)));
-               return St(rt, Nt.map((tt => St(tt, []))))
+                   return QZ
+                 }(ZZ.steps, fZ.to),
+                 GZ = aZ.filter((ZZ => ZZ !== fZ && QZ.has(ZZ.from)));
+               return sZ(fZ, GZ.map((ZZ => sZ(ZZ, []))))
```

#### 1229. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14766` → after: `L14724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14724) · [Before (L14766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14766)

```diff
-           if ("progressStep" === (null === Nt || void 0 === Nt ? void 0 : Nt.kind)) {
+           if ("progressStep" === (null === GZ || void 0 === GZ ? void 0 : GZ.kind)) {
```

#### 1230. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14768-L14774` → after: `L14726-L14732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14726-L14732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14726-L14732) · [Before (L14768-L14774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14768-L14774)

```diff
-               progression: tt
-             } = Nt, rt = tt.values[0].players, Bt = tt.steps.filter((tt => tt.from.players >= rt * lK)), kt = (Bt, kt) => ({
-               from: EK(tt.eventType, Bt.from.value),
-               to: EK(tt.eventType, Bt.to.value),
-               isOrLater: Bt.reached > Bt.to.players,
-               fromPlayers: Bt.from.players,
-               lost: Bt.lost,
+               progression: ZZ
+             } = GZ, fZ = ZZ.values[0].players, QZ = ZZ.steps.filter((ZZ => ZZ.from.players >= fZ * Vh)), aZ = (QZ, aZ) => ({
+               from: lh(ZZ.eventType, QZ.from.value),
+               to: lh(ZZ.eventType, QZ.to.value),
+               isOrLater: QZ.reached > QZ.to.players,
+               fromPlayers: QZ.from.players,
+               lost: QZ.lost,
```

#### 1231. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14778-L14779` → after: `L14736-L14737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14736-L14737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14736-L14737) · [Before (L14778-L14779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14778-L14779)

```diff
-                 gameCategory: tt.gameCategory,
-                 eventType: tt.eventType,
+                 gameCategory: ZZ.gameCategory,
+                 eventType: ZZ.eventType,
```

#### 1232. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14782-L14786` → after: `L14740-L14744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14740-L14744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14740-L14744) · [Before (L14782-L14786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14782-L14786)

```diff
-               share: Bt.share,
-               players: Bt.from.players * Math.min(1, rt > 0 && gt > 0 ? gt / rt : 1),
-               later: kt
-             }), St = [Nt.step, Nt.mostLost, tt.lowestShare].filter((tt => null !== tt && Bt.includes(tt)));
-             return [...new Set(St)].map((tt => kt(tt, Bt.slice(Bt.indexOf(tt) + 1).map((tt => kt(tt, []))))))
+               share: QZ.share,
+               players: QZ.from.players * Math.min(1, fZ > 0 && pZ > 0 ? pZ / fZ : 1),
+               later: aZ
+             }), sZ = [GZ.step, GZ.mostLost, ZZ.lowestShare].filter((ZZ => null !== ZZ && QZ.includes(ZZ)));
+             return [...new Set(sZ)].map((ZZ => aZ(ZZ, QZ.slice(QZ.indexOf(ZZ) + 1).map((ZZ => aZ(ZZ, []))))))
```

#### 1233. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14791-L14808` → after: `L14749-L14766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14749-L14766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14749-L14766) · [Before (L14791-L14808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14791-L14808)

```diff
-         function BZ(tt, rt) {
-           const Bt = (0, KY.n)(tt);
-           return Bt.startsWith(`${rt}: `) ? Bt.slice(rt.length + 2) : null
-         }
- 
-         function kZ(tt, rt) {
-           var Bt, kt;
-           const St = function(tt) {
-             var rt, Bt, kt, St;
-             const Nt = null !== (rt = null === (Bt = tt.playerTotals) || void 0 === Bt ? void 0 : Bt.playerTotals) && void 0 !== rt ? rt : {},
-               gt = null !== (kt = null === (St = tt.flow) || void 0 === St ? void 0 : St.edges) && void 0 !== kt ? kt : [];
-             let Lt = null;
-             return (0, KY.e)(Nt, ((rt, Bt, kt) => {
-               var St;
-               const Nt = null === (St = tt.worldCode) || void 0 === St ? void 0 : St.events.find((tt => tt.isLiteralType && tt.eventType === Bt));
-               if (!AK.test(Bt) || void 0 === Nt || null !== Nt.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+         function jh(ZZ, fZ) {
+           const QZ = (0, br.k)(ZZ);
+           return QZ.startsWith(`${fZ}: `) ? QZ.slice(fZ.length + 2) : null
+         }
+ 
+         function Bh(ZZ, fZ) {
+           var QZ, aZ;
+           const sZ = function(ZZ) {
+             var fZ, QZ, aZ, sZ;
+             const GZ = null !== (fZ = null === (QZ = ZZ.playerTotals) || void 0 === QZ ? void 0 : QZ.playerTotals) && void 0 !== fZ ? fZ : {},
+               pZ = null !== (aZ = null === (sZ = ZZ.flow) || void 0 === sZ ? void 0 : sZ.edges) && void 0 !== aZ ? aZ : [];
+             let yZ = null;
+             return (0, br.b)(GZ, ((fZ, QZ, aZ) => {
+               var sZ;
+               const GZ = null === (sZ = ZZ.worldCode) || void 0 === sZ ? void 0 : sZ.events.find((ZZ => ZZ.isLiteralType && ZZ.eventType === QZ));
+               if (!Ph.test(QZ) || void 0 === GZ || null !== GZ.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1234. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14810-L14811` → after: `L14768-L14769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14768-L14769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14768-L14769) · [Before (L14810-L14811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14810-L14811)

```diff
-                     value: rt,
-                     players: Bt
+                     value: fZ,
+                     players: QZ
```

#### 1235. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14813-L14814` → after: `L14771-L14772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14771-L14772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14771-L14772) · [Before (L14813-L14814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14813-L14814)

```diff
-                 })).sort(((tt, rt) => rt.players - tt.players)),
-                 Dt = new Map(Yt.map(((tt, rt) => {
+                 })).sort(((ZZ, fZ) => fZ.players - ZZ.players)),
+                 NZ = new Map(rZ.map(((ZZ, fZ) => {
```

#### 1236. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14816-L14818` → after: `L14774-L14776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14774-L14776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14774-L14776) · [Before (L14816-L14818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14816-L14818)

```diff
-                     value: Bt
-                   } = tt;
-                   return [Bt, rt]
+                     value: QZ
+                   } = ZZ;
+                   return [QZ, fZ]
```

#### 1237. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14820` → after: `L14778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14778) · [Before (L14820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14820)

```diff
-                 dt = Yt.every((tt => {
+                 gZ = rZ.every((ZZ => {
```

#### 1238. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14822-L14824` → after: `L14780-L14782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14780-L14782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14780-L14782) · [Before (L14822-L14824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14822-L14824)

```diff
-                     value: rt
-                   } = tt;
-                   return Nt.values.includes(rt)
+                     value: fZ
+                   } = ZZ;
+                   return GZ.values.includes(fZ)
```

#### 1239. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14826` → after: `L14784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14784) · [Before (L14826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14826)

```diff
-                 xt = Yt.slice(1).every(((tt, rt) => {
+                 IZ = rZ.slice(1).every(((ZZ, fZ) => {
```

#### 1240. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14828-L14830` → after: `L14786-L14788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14786-L14788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14786-L14788) · [Before (L14828-L14830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14828-L14830)

```diff
-                     players: Bt
-                   } = tt;
-                   return Bt < Yt[rt].players
+                     players: QZ
+                   } = ZZ;
+                   return QZ < rZ[fZ].players
```

#### 1241. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14832-L14836` → after: `L14790-L14794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14790-L14794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14790-L14794) · [Before (L14832-L14836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14832-L14836)

```diff
-                 nt = gt.some((tt => {
-                   var rt, kt;
-                   const St = Dt.get(null !== (rt = BZ(tt.from, Bt)) && void 0 !== rt ? rt : ""),
-                     Nt = Dt.get(null !== (kt = BZ(tt.to, Bt)) && void 0 !== kt ? kt : "");
-                   return void 0 !== St && void 0 !== Nt && St > Nt
+                 CZ = pZ.some((ZZ => {
+                   var fZ, aZ;
+                   const sZ = NZ.get(null !== (fZ = jh(ZZ.from, QZ)) && void 0 !== fZ ? fZ : ""),
+                     GZ = NZ.get(null !== (aZ = jh(ZZ.to, QZ)) && void 0 !== aZ ? aZ : "");
+                   return void 0 !== sZ && void 0 !== GZ && sZ > GZ
```

#### 1242. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14838-L14842` → after: `L14796-L14800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14796-L14800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14796-L14800) · [Before (L14838-L14842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14838-L14842)

```diff
-                 Ut = null === Lt || Yt[0].players > Lt.values[0].players;
-               Yt.length >= uK && dt && xt && !nt && Ut && (Lt = {
-                 gameCategory: rt,
-                 eventType: Bt,
-                 values: Yt
+                 KZ = null === yZ || rZ[0].players > yZ.values[0].players;
+               rZ.length >= ih && gZ && IZ && !CZ && KZ && (yZ = {
+                 gameCategory: fZ,
+                 eventType: QZ,
+                 values: rZ
```

#### 1243. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14844-L14847` → after: `L14802-L14805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14802-L14805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14802-L14805) · [Before (L14844-L14847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14844-L14847)

```diff
-             })), Lt
-           }(tt);
-           if (null === St) return [];
-           const Nt = null !== (Bt = null === (kt = tt.stats) || void 0 === kt ? void 0 : kt.rankingWindow.uniquePlayers) && void 0 !== Bt ? Bt : 0,
+             })), yZ
+           }(ZZ);
+           if (null === sZ) return [];
+           const GZ = null !== (QZ = null === (aZ = ZZ.stats) || void 0 === aZ ? void 0 : aZ.rankingWindow.uniquePlayers) && void 0 !== QZ ? QZ : 0,
```

#### 1244. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14849-L14855` → after: `L14807-L14813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14807-L14813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14807-L14813) · [Before (L14849-L14855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14849-L14855)

```diff
-               values: gt,
-               eventType: Lt
-             } = St,
-             Yt = gt[0].players,
-             Dt = {
-               gameCategory: St.gameCategory,
-               eventType: Lt,
+               values: pZ,
+               eventType: yZ
+             } = sZ,
+             rZ = pZ[0].players,
+             NZ = {
+               gameCategory: sZ.gameCategory,
+               eventType: yZ,
```

#### 1245. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14858-L14863` → after: `L14816-L14821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14816-L14821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14816-L14821) · [Before (L14858-L14863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14858-L14863)

```diff
-             dt = gt.slice(1).flatMap(((tt, Bt) => {
-               const kt = gt[Bt];
-               return kt.players >= rt && kt.players >= Yt * lK ? [{
-                 from: kt,
-                 to: tt,
-                 lost: kt.players - tt.players
+             gZ = pZ.slice(1).flatMap(((ZZ, QZ) => {
+               const aZ = pZ[QZ];
+               return aZ.players >= fZ && aZ.players >= rZ * Vh ? [{
+                 from: aZ,
+                 to: ZZ,
+                 lost: aZ.players - ZZ.players
```

#### 1246. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14866-L14868` → after: `L14824-L14826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14824-L14826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14824-L14826) · [Before (L14866-L14868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14866-L14868)

```diff
-             xt = (tt, rt) => ({
-               from: tt.from.value,
-               to: tt.to.value,
+             IZ = (ZZ, fZ) => ({
+               from: ZZ.from.value,
+               to: ZZ.to.value,
```

#### 1247. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14870-L14871` → after: `L14828-L14829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14828-L14829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14828-L14829) · [Before (L14870-L14871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14870-L14871)

```diff
-               fromPlayers: tt.from.players,
-               lost: tt.lost,
+               fromPlayers: ZZ.from.players,
+               lost: ZZ.lost,
```

#### 1248. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14874-L14878` → after: `L14832-L14836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14832-L14836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14832-L14836) · [Before (L14874-L14878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14874-L14878)

```diff
-               selection: Dt,
-               group: Lt,
-               share: tt.to.players / tt.from.players,
-               players: tt.from.players * Math.min(1, Yt > 0 && Nt > 0 ? Nt / Yt : 1),
-               later: rt
+               selection: NZ,
+               group: yZ,
+               share: ZZ.to.players / ZZ.from.players,
+               players: ZZ.from.players * Math.min(1, rZ > 0 && GZ > 0 ? GZ / rZ : 1),
+               later: fZ
```

#### 1249. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14880-L14885` → after: `L14838-L14843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14838-L14843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14838-L14843) · [Before (L14880-L14885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14880-L14885)

```diff
-             nt = [...dt].sort(((tt, rt) => rt.lost - tt.lost))[0],
-             Ut = [...dt].sort(((tt, rt) => tt.to.players / tt.from.players - rt.to.players / rt.from.players))[0];
-           return [...new Set([nt, Ut])].flatMap((tt => {
-             if (void 0 === tt) return [];
-             const rt = dt.slice(dt.indexOf(tt) + 1).map((tt => xt(tt, [])));
-             return [xt(tt, rt)]
+             CZ = [...gZ].sort(((ZZ, fZ) => fZ.lost - ZZ.lost))[0],
+             KZ = [...gZ].sort(((ZZ, fZ) => ZZ.to.players / ZZ.from.players - fZ.to.players / fZ.from.players))[0];
+           return [...new Set([CZ, KZ])].flatMap((ZZ => {
+             if (void 0 === ZZ) return [];
+             const fZ = gZ.slice(gZ.indexOf(ZZ) + 1).map((ZZ => IZ(ZZ, [])));
+             return [IZ(ZZ, fZ)]
```

#### 1250. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14889` → after: `L14847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14847) · [Before (L14889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14889)

```diff
-         function SZ(tt, rt) {
+         function Zo(ZZ, fZ) {
```

#### 1251. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14891-L14897` → after: `L14849-L14855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14849-L14855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14849-L14855) · [Before (L14891-L14897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14891-L14897)

```diff
-             share: Bt,
-             players: kt,
-             later: St,
-             ...Nt
-           } = tt, gt = 1 - Bt - zK;
-           return gt > 0 && kt >= rt && Nt.fromPlayers >= rt ? {
-             ...Nt,
+             share: QZ,
+             players: aZ,
+             later: sZ,
+             ...GZ
+           } = ZZ, pZ = 1 - QZ - kh;
+           return pZ > 0 && aZ >= fZ && GZ.fromPlayers >= fZ ? {
+             ...GZ,
```

#### 1252. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14899` → after: `L14857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14857) · [Before (L14899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14899)

```diff
-             score: gt * kt
+             score: pZ * aZ
```

#### 1253. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14903-L14908` → after: `L14861-L14866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14861-L14866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14861-L14866) · [Before (L14903-L14908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14903-L14908)

```diff
-         function NZ(tt, rt, Bt, kt, St, Nt) {
-           if (Bt.length < uK || Bt[0].players < kt) return null;
-           const gt = Bt.slice(1).flatMap(((tt, rt) => {
-             const Nt = Bt[rt],
-               gt = St > 0 ? Math.min(Nt.players, St) : Nt.players;
-             return Nt.players >= kt ? [(1 - Math.min(1, tt.players / Nt.players) - zK) * gt] : []
+         function fo(ZZ, fZ, QZ, aZ, sZ, GZ) {
+           if (QZ.length < ih || QZ[0].players < aZ) return null;
+           const pZ = QZ.slice(1).flatMap(((ZZ, fZ) => {
+             const GZ = QZ[fZ],
+               pZ = sZ > 0 ? Math.min(GZ.players, sZ) : GZ.players;
+             return GZ.players >= aZ ? [(1 - Math.min(1, ZZ.players / GZ.players) - kh) * pZ] : []
```

#### 1254. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14912-L14929` → after: `L14870-L14887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14870-L14887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14870-L14887) · [Before (L14912-L14929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14912-L14929)

```diff
-             eventType: tt,
-             order: rt,
-             values: Bt.slice(0, JK),
-             hasMore: Bt.length > JK,
-             selection: Nt,
-             score: (0, Yt.P)(gt, 0)
-           }
-         }
- 
-         function gZ(tt, rt, Bt) {
-           var kt, St, Nt, gt;
-           const Lt = null !== (kt = null === (St = tt.stats) || void 0 === St ? void 0 : St.rankingWindow.uniquePlayers) && void 0 !== kt ? kt : 0,
-             Yt = null !== (Nt = null === (gt = rt.dropoff) || void 0 === gt ? void 0 : gt.mostAboveMedian) && void 0 !== Nt ? Nt : null;
-           if (null === Yt || Lt < Bt) return null;
-           const Dt = Un(Yt);
-           if (null === Dt.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+             eventType: ZZ,
+             order: fZ,
+             values: QZ.slice(0, Hh),
+             hasMore: QZ.length > Hh,
+             selection: GZ,
+             score: (0, rZ.T)(pZ, 0)
+           }
+         }
+ 
+         function Qo(ZZ, fZ, QZ) {
+           var aZ, sZ, GZ, pZ;
+           const yZ = null !== (aZ = null === (sZ = ZZ.stats) || void 0 === sZ ? void 0 : sZ.rankingWindow.uniquePlayers) && void 0 !== aZ ? aZ : 0,
+             rZ = null !== (GZ = null === (pZ = fZ.dropoff) || void 0 === pZ ? void 0 : pZ.mostAboveMedian) && void 0 !== GZ ? GZ : null;
+           if (null === rZ || yZ < QZ) return null;
+           const NZ = qC(rZ);
+           if (null === NZ.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1255. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14931-L14934` → after: `L14889-L14892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14889-L14892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14889-L14892) · [Before (L14931-L14934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14931-L14934)

```diff
-             minute: Dt.minute,
-             ended: Dt.endedPercent,
-             typicalEnded: Dt.medianEndedPercent,
-             score: dt / 100 * Lt
+             minute: NZ.minute,
+             ended: NZ.endedPercent,
+             typicalEnded: NZ.medianEndedPercent,
+             score: gZ / 100 * yZ
```

#### 1256. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14938-L14939` → after: `L14896-L14897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14896-L14897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14896-L14897) · [Before (L14938-L14939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14938-L14939)

```diff
-         function LZ(tt, rt) {
-           const Bt = 1 === tt.events.filter((tt => tt.eventType === rt.eventType)).length;
+         function ao(ZZ, fZ) {
+           const QZ = 1 === ZZ.events.filter((ZZ => ZZ.eventType === fZ.eventType)).length;
```

#### 1257. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14941-L14943` → after: `L14899-L14901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14899-L14901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14899-L14901) · [Before (L14941-L14943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14941-L14943)

```diff
-             gameCategory: tt.gameCategoryId,
-             eventType: rt.eventType,
-             eventValue: Bt ? null : rt.eventValue
+             gameCategory: ZZ.gameCategoryId,
+             eventType: fZ.eventType,
+             eventValue: QZ ? null : fZ.eventValue
```

#### 1258. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14947-L14951` → after: `L14905-L14909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14905-L14909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14905-L14909) · [Before (L14947-L14951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14947-L14951)

```diff
-         function YZ(tt, rt) {
-           var Bt, kt;
-           const St = null !== (Bt = null === (kt = tt.stats) || void 0 === kt ? void 0 : kt.rankingWindow.uniquePlayers) && void 0 !== Bt ? Bt : 0,
-             Nt = [...tt.heatmaps].sort(((tt, rt) => rt.players.totalCount - tt.players.totalCount))[0];
-           if (void 0 === Nt || St < rt) return null;
+         function so(ZZ, fZ) {
+           var QZ, aZ;
+           const sZ = null !== (QZ = null === (aZ = ZZ.stats) || void 0 === aZ ? void 0 : aZ.rankingWindow.uniquePlayers) && void 0 !== QZ ? QZ : 0,
+             GZ = [...ZZ.heatmaps].sort(((ZZ, fZ) => fZ.players.totalCount - ZZ.players.totalCount))[0];
+           if (void 0 === GZ || sZ < fZ) return null;
```

#### 1259. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14953-L14960` → after: `L14911-L14918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14911-L14918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14911-L14918) · [Before (L14953-L14960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14953-L14960)

```diff
-             areas: gt,
-             total: Lt
-           } = CU(Nt.players), Yt = gt[0];
-           if (void 0 === Yt || Lt <= 0 || Yt.count / Lt < eK) return null;
-           const Dt = tt => ({
-               x: tt.x,
-               z: tt.z,
-               y: tt.busiestY
+             areas: pZ,
+             total: yZ
+           } = HK(GZ.players), rZ = pZ[0];
+           if (void 0 === rZ || yZ <= 0 || rZ.count / yZ < Yh) return null;
+           const NZ = ZZ => ({
+               x: ZZ.x,
+               z: ZZ.z,
+               y: ZZ.busiestY
```

#### 1260. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14962` → after: `L14920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14920) · [Before (L14962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14962)

```diff
-             dt = Yt.count / Lt;
+             gZ = rZ.count / yZ;
```

#### 1261. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14965-L14970` → after: `L14923-L14928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14923-L14928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14923-L14928) · [Before (L14965-L14970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14965-L14970)

```diff
-             category: Nt.gameCategoryId,
-             square: Dt(Yt),
-             share: dt,
-             next: gt.slice(1, 1 + vK).filter((tt => tt.count / Lt >= HK)).map((tt => ({
-               square: Dt(tt),
-               share: tt.count / Lt
+             category: GZ.gameCategoryId,
+             square: NZ(rZ),
+             share: gZ,
+             next: pZ.slice(1, 1 + Fh).filter((ZZ => ZZ.count / yZ >= Oh)).map((ZZ => ({
+               square: NZ(ZZ),
+               share: ZZ.count / yZ
```

#### 1262. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14973` → after: `L14931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14931) · [Before (L14973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14973)

```diff
-               gameCategory: Nt.gameCategoryId,
+               gameCategory: GZ.gameCategoryId,
```

#### 1263. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14977-L14993` → after: `L14935-L14951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14935-L14951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14935-L14951) · [Before (L14977-L14993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14977-L14993)

```diff
-             score: (dt - eK) * St
-           }
-         }
-         const DZ = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           dZ = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function xZ(tt, rt) {
-           var Bt, kt, St, Nt;
-           if (! function(tt) {
-               var rt, Bt, kt, St;
-               const Nt = tt.worldCode;
-               return [...(null !== (rt = null === Nt || void 0 === Nt ? void 0 : Nt.functions) && void 0 !== rt ? rt : []).map((tt => tt.name)), ...(null !== (Bt = null === Nt || void 0 === Nt ? void 0 : Nt.constants) && void 0 !== Bt ? Bt : []).map((tt => tt.name)), ...(null !== … [truncated]
-             }(tt)) return null;
-           const gt = tt.heatmaps.some((tt => tt.players.totalCount > 0 || tt.events.some((tt => tt.heatmap.totalCount > 0)))),
-             Lt = tt.missing.some((tt => qK.test(tt)));
-           if ((null !== (Bt = null === (kt = tt.flow) || void 0 === kt ? void 0 : kt.edges.length) && void 0 !== Bt ? Bt : 0) > 0 || rt.progressions.length > 0 || gt || Lt) return null;
- ... (1 more removed lines; see GitHub link above)
+             score: (gZ - Yh) * sZ
+           }
+         }
+         const Go = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           po = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function yo(ZZ, fZ) {
+           var QZ, aZ, sZ, GZ;
+           if (! function(ZZ) {
+               var fZ, QZ, aZ, sZ;
+               const GZ = ZZ.worldCode;
+               return [...(null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.functions) && void 0 !== fZ ? fZ : []).map((ZZ => ZZ.name)), ...(null !== (QZ = null === GZ || void 0 === GZ ? void 0 : GZ.constants) && void 0 !== QZ ? QZ : []).map((ZZ => ZZ.name)), ...(null !== … [truncated]
+             }(ZZ)) return null;
+           const pZ = ZZ.heatmaps.some((ZZ => ZZ.players.totalCount > 0 || ZZ.events.some((ZZ => ZZ.heatmap.totalCount > 0)))),
+             yZ = ZZ.missing.some((ZZ => Uh.test(ZZ)));
+           if ((null !== (QZ = null === (aZ = ZZ.flow) || void 0 === aZ ? void 0 : aZ.edges.length) && void 0 !== QZ ? QZ : 0) > 0 || fZ.progressions.length > 0 || pZ || yZ) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1264. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L14996` → after: `L14954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14954) · [Before (L14996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L14996)

```diff
-             line: Hx(tt.worldCode, Yt),
+             line: wI(ZZ.worldCode, rZ),
```

#### 1265. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15001-L15014` → after: `L14959-L14972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14959-L14972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14959-L14972) · [Before (L15001-L15014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15001-L15014)

```diff
-         function nZ(tt) {
-           var rt, Bt, kt, St;
-           const Nt = OU(tt),
-             gt = null !== (rt = null === (Bt = tt.stats) || void 0 === Bt ? void 0 : Bt.rankingWindow.uniquePlayers) && void 0 !== rt ? rt : 0,
-             Lt = gt >= TK && gt < VK,
-             Yt = Lt ? TK : VK,
-             Dt = function(tt, rt) {
-               return tt.flatMap((tt => {
-                 const Bt = SZ(tt, rt);
-                 if (null === Bt) return [];
-                 const kt = tt.later.map((tt => SZ(tt, rt))).filter((tt => null !== tt && tt.lost >= Bt.lost * GK)).sort(((tt, rt) => rt.lost - tt.lost))[0];
-                 return [void 0 === kt ? Bt : {
-                   ...Bt,
-                   next: kt
+         function ro(ZZ) {
+           var fZ, QZ, aZ, sZ;
+           const GZ = AK(ZZ),
+             pZ = null !== (fZ = null === (QZ = ZZ.stats) || void 0 === QZ ? void 0 : QZ.rankingWindow.uniquePlayers) && void 0 !== fZ ? fZ : 0,
+             yZ = pZ >= th && pZ < Eh,
+             rZ = yZ ? th : Eh,
+             NZ = function(ZZ, fZ) {
+               return ZZ.flatMap((ZZ => {
+                 const QZ = Zo(ZZ, fZ);
+                 if (null === QZ) return [];
+                 const aZ = ZZ.later.map((ZZ => Zo(ZZ, fZ))).filter((ZZ => null !== ZZ && ZZ.lost >= QZ.lost * Rh)).sort(((ZZ, fZ) => fZ.lost - ZZ.lost))[0];
+                 return [void 0 === aZ ? QZ : {
+                   ...QZ,
+                   next: aZ
```

#### 1266. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15016-L15021` → after: `L14974-L14979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14974-L14979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14974-L14979) · [Before (L15016-L15021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15016-L15021)

```diff
-               })).sort(((tt, rt) => rt.score - tt.score)).slice(0, IK)
-             }([...rZ(tt, Nt, Yt), ...kZ(tt, Yt)], Yt),
-             dt = null !== (kt = Lt ? function(tt, rt, Bt) {
-               var kt, St;
-               const Nt = nn(null !== (kt = null === (St = tt.playerTotals) || void 0 === St ? void 0 : St.playerTotals) && void 0 !== kt ? kt : {}, rt)[0];
-               if (void 0 === Nt) return null;
+               })).sort(((ZZ, fZ) => fZ.score - ZZ.score)).slice(0, Th)
+             }([...wh(ZZ, GZ, rZ), ...Bh(ZZ, rZ)], rZ),
+             gZ = null !== (aZ = yZ ? function(ZZ, fZ, QZ) {
+               var aZ, sZ;
+               const GZ = uC(null !== (aZ = null === (sZ = ZZ.playerTotals) || void 0 === sZ ? void 0 : sZ.playerTotals) && void 0 !== aZ ? aZ : {}, fZ)[0];
+               if (void 0 === GZ) return null;
```

#### 1267. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15023-L15024` → after: `L14981-L14982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14981-L14982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14981-L14982) · [Before (L15023-L15024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15023-L15024)

```diff
-                 eventType: gt
-               } = Nt, Lt = Nt.values.map((tt => {
+                 eventType: pZ
+               } = GZ, yZ = GZ.values.map((ZZ => {
```

#### 1268. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15026-L15028` → after: `L14984-L14986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14984-L14986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14984-L14986) · [Before (L15026-L15028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15026-L15028)

```diff
-                   value: rt,
-                   players: Bt
-                 } = tt;
+                   value: fZ,
+                   players: QZ
+                 } = ZZ;
```

#### 1269. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15030-L15031` → after: `L14988-L14989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14988-L14989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14988-L14989) · [Before (L15030-L15031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15030-L15031)

```diff
-                   name: EK(gt, rt),
-                   players: Bt
+                   name: lh(pZ, fZ),
+                   players: QZ
```

#### 1270. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15033-L15035` → after: `L14991-L14993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14991-L14993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14991-L14993) · [Before (L15033-L15035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15033-L15035)

```diff
-               })), Yt = {
-                 gameCategory: Nt.gameCategory,
-                 eventType: gt,
+               })), rZ = {
+                 gameCategory: GZ.gameCategory,
+                 eventType: pZ,
```

#### 1271. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15037-L15039` → after: `L14995-L14997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14995-L14997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14995-L14997) · [Before (L15037-L15039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15037-L15039)

```diff
-               }, Dt = NZ(gt, "number", Lt, rt, Bt, Yt), dt = Nt.steps.filter((tt => tt.from.players >= RK && 1 - tt.share > zK)).sort(((tt, rt) => tt.share - rt.share || rt.lost - tt.lost))[0];
-               return "ladder" !== (null === Dt || void 0 === Dt ? void 0 : Dt.kind) || void 0 === dt ? Dt : {
-                 ...Dt,
+               }, NZ = fo(pZ, "number", yZ, fZ, QZ, rZ), gZ = GZ.steps.filter((ZZ => ZZ.from.players >= mh && 1 - ZZ.share > kh)).sort(((ZZ, fZ) => ZZ.share - fZ.share || fZ.lost - ZZ.lost))[0];
+               return "ladder" !== (null === NZ || void 0 === NZ ? void 0 : NZ.kind) || void 0 === gZ ? NZ : {
+                 ...NZ,
```

#### 1272. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15041-L15045` → after: `L14999-L15003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R14999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L14999-L15003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L14999-L15003) · [Before (L15041-L15045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15041-L15045)

```diff
-                   from: EK(gt, dt.from.value),
-                   to: EK(gt, dt.to.value),
-                   fromPlayers: dt.from.players,
-                   reached: dt.reached,
-                   isOrLater: dt.reached > dt.to.players
+                   from: lh(pZ, gZ.from.value),
+                   to: lh(pZ, gZ.to.value),
+                   fromPlayers: gZ.from.players,
+                   reached: gZ.reached,
+                   isOrLater: gZ.reached > gZ.to.players
```

#### 1273. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15048-L15055` → after: `L15006-L15013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15006-L15013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15006-L15013) · [Before (L15048-L15055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15048-L15055)

```diff
-             }(tt, Yt, gt) : null) && void 0 !== kt ? kt : 0 === Dt.length ? function(tt, rt, Bt) {
-               var kt, St;
-               let Nt = null;
-               const gt = null !== (kt = null === (St = tt.playerTotals) || void 0 === St ? void 0 : St.playerTotals) && void 0 !== kt ? kt : {};
-               return (0, KY.e)(gt, ((tt, kt, St) => {
-                 if (!AK.test(kt)) return;
-                 const gt = NZ(kt, "players", Object.entries(St).map((tt => {
-                   let [rt, Bt] = tt;
+             }(ZZ, rZ, pZ) : null) && void 0 !== aZ ? aZ : 0 === NZ.length ? function(ZZ, fZ, QZ) {
+               var aZ, sZ;
+               let GZ = null;
+               const pZ = null !== (aZ = null === (sZ = ZZ.playerTotals) || void 0 === sZ ? void 0 : sZ.playerTotals) && void 0 !== aZ ? aZ : {};
+               return (0, br.b)(pZ, ((ZZ, aZ, sZ) => {
+                 if (!Ph.test(aZ)) return;
+                 const pZ = fo(aZ, "players", Object.entries(sZ).map((ZZ => {
+                   let [fZ, QZ] = ZZ;
```

#### 1274. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15057-L15058` → after: `L15015-L15016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15015-L15016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15015-L15016) · [Before (L15057-L15058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15057-L15058)

```diff
-                     name: rt,
-                     players: Bt
+                     name: fZ,
+                     players: QZ
```

#### 1275. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15060-L15062` → after: `L15018-L15020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15018-L15020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15018-L15020) · [Before (L15060-L15062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15060-L15062)

```diff
-                 })).sort(((tt, rt) => rt.players - tt.players)), rt, Bt, {
-                   gameCategory: tt,
-                   eventType: kt,
+                 })).sort(((ZZ, fZ) => fZ.players - ZZ.players)), fZ, QZ, {
+                   gameCategory: ZZ,
+                   eventType: aZ,
```

#### 1276. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15065-L15077` → after: `L15023-L15035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15023-L15035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15023-L15035) · [Before (L15065-L15077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15065-L15077)

```diff
-                 "ladder" === (null === gt || void 0 === gt ? void 0 : gt.kind) && (null === Nt || gt.values[0].players > Nt.values[0].players) && (Nt = gt)
-               })), Nt
-             }(tt, Yt, gt) : null,
-             xt = null === dt ? Dt : [dt],
-             nt = gZ(tt, Nt, Yt),
-             Ut = null !== (St = function(tt, rt) {
-               var Bt, kt;
-               const St = null !== (Bt = null === (kt = tt.stats) || void 0 === kt ? void 0 : kt.rankingWindow.uniquePlayers) && void 0 !== Bt ? Bt : 0;
-               if (St < rt) return null;
-               let Nt = null;
-               for (const gt of tt.heatmaps)
-                 for (const Bt of gt.events) {
-                   if (!(0, Fd.k)(Bt.eventType) || null !== (0, fY.j)(Bt.eventType, Bt.eventValue, tt.worldCode)) continue;
+                 "ladder" === (null === pZ || void 0 === pZ ? void 0 : pZ.kind) && (null === GZ || pZ.values[0].players > GZ.values[0].players) && (GZ = pZ)
+               })), GZ
+             }(ZZ, rZ, pZ) : null,
+             IZ = null === gZ ? NZ : [gZ],
+             CZ = Qo(ZZ, GZ, rZ),
+             KZ = null !== (sZ = function(ZZ, fZ) {
+               var QZ, aZ;
+               const sZ = null !== (QZ = null === (aZ = ZZ.stats) || void 0 === aZ ? void 0 : aZ.rankingWindow.uniquePlayers) && void 0 !== QZ ? QZ : 0;
+               if (sZ < fZ) return null;
+               let GZ = null;
+               for (const pZ of ZZ.heatmaps)
+                 for (const QZ of pZ.events) {
+                   if (!(0, Hg.m)(QZ.eventType) || null !== (0, cr.j)(QZ.eventType, QZ.eventValue, ZZ.worldCode)) continue;
```

#### 1277. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15079-L15082` → after: `L15037-L15040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15037-L15040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15037-L15040) · [Before (L15079-L15082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15079-L15082)

```diff
-                     areas: kt,
-                     total: St
-                   } = CU(Bt.heatmap), Lt = kt[0];
-                   void 0 === Lt || St < rt || Lt.count / St < eK || null !== Nt && Lt.count <= Nt.count || (Nt = {
+                     areas: aZ,
+                     total: sZ
+                   } = HK(QZ.heatmap), yZ = aZ[0];
+                   void 0 === yZ || sZ < fZ || yZ.count / sZ < Yh || null !== GZ && yZ.count <= GZ.count || (GZ = {
```

#### 1278. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15084` → after: `L15042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15042) · [Before (L15084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15084)

```diff
-                     category: gt.gameCategoryId,
+                     category: pZ.gameCategoryId,
```

#### 1279. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15086-L15088` → after: `L15044-L15046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15044-L15046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15044-L15046) · [Before (L15086-L15088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15086-L15088)

```diff
-                       x: Lt.x,
-                       z: Lt.z,
-                       y: Lt.busiestY
+                       x: yZ.x,
+                       z: yZ.z,
+                       y: yZ.busiestY
```

#### 1280. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15090-L15093` → after: `L15048-L15051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15048-L15051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15048-L15051) · [Before (L15090-L15093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15090-L15093)

```diff
-                     count: Lt.count,
-                     total: St,
-                     death: "" === Bt.eventValue ? null : `${Bt.eventType}: ${Bt.eventValue}`,
-                     selection: LZ(gt, Bt)
+                     count: yZ.count,
+                     total: sZ,
+                     death: "" === QZ.eventValue ? null : `${QZ.eventType}: ${QZ.eventValue}`,
+                     selection: ao(pZ, QZ)
```

#### 1281. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15096-L15098` → after: `L15054-L15056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15054-L15056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15054-L15056) · [Before (L15096-L15098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15096-L15098)

```diff
-               return null === Nt ? null : {
-                 ...Nt,
-                 score: (Nt.count / Nt.total - eK) * St
+               return null === GZ ? null : {
+                 ...GZ,
+                 score: (GZ.count / GZ.total - Yh) * sZ
```

#### 1282. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15100-L15111` → after: `L15058-L15069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15058-L15069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15058-L15069) · [Before (L15100-L15111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15100-L15111)

```diff
-             }(tt, Yt)) && void 0 !== St ? St : YZ(tt, Yt),
-             Mt = null !== nt && (0 === xt.length || nt.score > xt[0].score) ? [nt, ...xt] : xt,
-             it = (null === Ut ? Mt : [...Mt, Ut]).map((tt => Lt ? {
-               ...tt,
-               fewPlayers: gt
-             } : tt)),
-             Wt = xZ(tt, Nt);
-           return null === Wt ? it : [...it, Wt]
-         }
- 
-         function UZ(tt) {
-           return ` ${tt.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const MZ=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function iZ(tt,rt){const Bt=UZ(rt);switch(tt.kind){case"step":{const rt=function(tt){var rt,Bt;return null!==(rt … [truncated]
+             }(ZZ, rZ)) && void 0 !== sZ ? sZ : so(ZZ, rZ),
+             vZ = null !== CZ && (0 === IZ.length || CZ.score > IZ[0].score) ? [CZ, ...IZ] : IZ,
+             uZ = (null === KZ ? vZ : [...vZ, KZ]).map((ZZ => yZ ? {
+               ...ZZ,
+               fewPlayers: pZ
+             } : ZZ)),
+             qZ = yo(ZZ, GZ);
+           return null === qZ ? uZ : [...uZ, qZ]
+         }
+ 
+         function No(ZZ) {
+           return ` ${ZZ.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const go=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Io(ZZ,fZ){const QZ=No(fZ);switch(ZZ.kind){case"step":{const fZ=function(ZZ){var fZ,QZ;return null!==(fZ … [truncated]
```

#### 1283. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15113` → after: `L15071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15071) · [Before (L15113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15113)

```diff
-             rt[1]
+             fZ[1]
```

#### 1284. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15116` → after: `L15074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15074) · [Before (L15116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15116)

```diff
-             rt[2]
+             fZ[2]
```

#### 1285. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15118` → after: `L15076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15076) · [Before (L15118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15118)

```diff
-           `]}(tt).some((tt=>function(tt,rt){const Bt=UZ(rt).trim();return""!==Bt&&tt.includes(`
+           `]}(ZZ).some((ZZ=>function(ZZ,fZ){const QZ=No(fZ).trim();return""!==QZ&&ZZ.includes(`
```

#### 1286. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15120` → after: `L15078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15078) · [Before (L15120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15120)

```diff
-             Bt
+             QZ
```

#### 1287. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15122` → after: `L15080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15080) · [Before (L15122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15122)

```diff
-           `)}(Bt,tt)));return kt(tt.to)||kt(tt.from)&&null!==rt&&Bt.includes(`
+           `)}(QZ,ZZ)));return aZ(ZZ.to)||aZ(ZZ.from)&&null!==fZ&&QZ.includes(`
```

#### 1288. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15124` → after: `L15082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15082) · [Before (L15124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15124)

```diff
-             rt
+             fZ
```

#### 1289. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15126` → after: `L15084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15084) · [Before (L15126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15126)

```diff
-           `)}case"deaths":case"place":{const{square:Bt}=tt;return function(tt){return[...tt.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((tt=>({x:Number(tt[1]),z:Number(tt[2])})))}(rt).some((tt=>function(tt,rt){return tt.x>=rt.x&&tt.x<rt.x+FU&&tt.z>=r … [truncated]
+           `)}case"deaths":case"place":{const{square:QZ}=ZZ;return function(ZZ){return[...ZZ.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((ZZ=>({x:Number(ZZ[1]),z:Number(ZZ[2])})))}(fZ).some((ZZ=>function(ZZ,fZ){return ZZ.x>=fZ.x&&ZZ.x<fZ.x+dK&&ZZ.z>=f … [truncated]
```

#### 1290. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15128` → after: `L15086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15086) · [Before (L15128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15128)

```diff
-             kt
+             aZ
```

#### 1291. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15132` → after: `L15090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15090) · [Before (L15132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15132)

```diff
-             kt
+             aZ
```

#### 1292. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15136` → after: `L15094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15094) · [Before (L15136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15136)

```diff
-             kt
+             aZ
```

#### 1293. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15140` → after: `L15098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15098) · [Before (L15140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15140)

```diff
-             kt
+             aZ
```

#### 1294. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15144` → after: `L15102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15102) · [Before (L15144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15144)

```diff
-             tt
+             ZZ
```

#### 1295. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15146` → after: `L15104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15104) · [Before (L15146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15146)

```diff
-           `)))}}}function WZ(tt,rt,Bt){if("young"===Bt){var kt;const Bt=[tt.reduce(((tt,rt)=>"unseen"!==rt.kind&&(null===tt||rt.score>tt.score)?rt:tt),null),null!==(kt=tt.find((tt=>"unseen"===tt.kind)))&&void 0!==kt?kt:null].find((tt=>null!==tt&&!iZ(tt,rt)));return void 0===Bt||n … [truncated]
+           `)))}}}function Co(ZZ,fZ,QZ){if("young"===QZ){var aZ;const QZ=[ZZ.reduce(((ZZ,fZ)=>"unseen"!==fZ.kind&&(null===ZZ||fZ.score>ZZ.score)?fZ:ZZ),null),null!==(aZ=ZZ.find((ZZ=>"unseen"===ZZ.kind)))&&void 0!==aZ?aZ:null].find((ZZ=>null!==ZZ&&!Io(ZZ,fZ)));return void 0===QZ||n … [truncated]
```

#### 1296. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15148` → after: `L15106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15106) · [Before (L15148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15148)

```diff
-             tt
+             ZZ
```

#### 1297. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15151` → after: `L15109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15109) · [Before (L15151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15151)

```diff
-             kt[2]
+             aZ[2]
```

#### 1298. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15155` → after: `L15113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15113) · [Before (L15155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15155)

```diff
-             tt
+             ZZ
```

#### 1299. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15158` → after: `L15116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15116) · [Before (L15158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15158)

```diff
-             rt
+             fZ
```

#### 1300. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15162` → after: `L15120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15120) · [Before (L15162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15162)

```diff
-             tt.x
+             ZZ.x
```

#### 1301. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15165` → after: `L15123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15123) · [Before (L15165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15165)

```diff
-             tt.x + Bt
+             ZZ.x + QZ
```

#### 1302. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15167` → after: `L15125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15125) · [Before (L15167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15167)

```diff
-             tt.z
+             ZZ.z
```

#### 1303. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15170` → after: `L15128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15128) · [Before (L15170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15170)

```diff
-             tt.z + Bt
+             ZZ.z + QZ
```

#### 1304. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15173` → after: `L15131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15131) · [Before (L15173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15173)

```diff
-             rt ? ` (height y ${tt.y})` : ""
+             fZ ? ` (height y ${ZZ.y})` : ""
```

#### 1305. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15177` → after: `L15135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15135) · [Before (L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15177)

```diff
-             tt.x + rt
+             ZZ.x + fZ
```

#### 1306. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15179` → after: `L15137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15137) · [Before (L15179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15179)

```diff
-             tt.z + rt
+             ZZ.z + fZ
```

#### 1307. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15183` → after: `L15141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15141) · [Before (L15183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15183)

```diff
-             rt("deaths")
+             fZ("deaths")
```

#### 1308. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15185` → after: `L15143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15143) · [Before (L15185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15185)

```diff
-           `];const Bt=tt.indexOf(": "),kt=-1===Bt?null:function(tt){const rt=tt.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((tt=>""!==tt));return rt.length>0&&rt.length<=3&&rt.every((tt=>/^[A-Za-z]+$/.test(tt)&&!/^[a-z]{3,}ed$/i.test(tt)&&!QZ.test(tt.toLowerCase()) … [truncated]
+           `];const QZ=ZZ.indexOf(": "),aZ=-1===QZ?null:function(ZZ){const fZ=ZZ.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((ZZ=>""!==ZZ));return fZ.length>0&&fZ.length<=3&&fZ.every((ZZ=>/^[A-Za-z]+$/.test(ZZ)&&!/^[a-z]{3,}ed$/i.test(ZZ)&&!zo.test(ZZ.toLowerCase()) … [truncated]
```

#### 1309. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15187` → after: `L15145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15145) · [Before (L15187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15187)

```diff
-             rt("deaths logged as")
+             fZ("deaths logged as")
```

#### 1310. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15191` → after: `L15149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15149) · [Before (L15191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15191)

```diff
-             kt
+             aZ
```

#### 1311. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15194` → after: `L15152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15152) · [Before (L15194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15194)

```diff
-             rt("deaths")
+             fZ("deaths")
```

#### 1312. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15198` → after: `L15156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15156) · [Before (L15198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15198)

```diff
-             tt.to
+             ZZ.to
```

#### 1313. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15201` → after: `L15159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15159) · [Before (L15201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15201)

```diff
-             Bt("or later")
+             QZ("or later")
```

#### 1314. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15205` → after: `L15163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15163) · [Before (L15205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15205)

```diff
-             (0, qN.e)(tt.group)
+             (0, TG.b)(ZZ.group)
```

#### 1315. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15207` → after: `L15165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15165) · [Before (L15207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15207)

```diff
-             tt.from
+             ZZ.from
```

#### 1316. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15210` → after: `L15168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15168) · [Before (L15210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15210)

```diff
-             tt.to
+             ZZ.to
```

#### 1317. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15214` → after: `L15172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15172) · [Before (L15214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15214)

```diff
-             (0, qN.m)(tt.lost)
+             (0, TG.g)(ZZ.lost)
```

#### 1318. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15217` → after: `L15175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15175) · [Before (L15217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15217)

```diff
-             Bt("of the")
+             QZ("of the")
```

#### 1319. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15220` → after: `L15178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15178) · [Before (L15220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15220)

```diff
-             (0, qN.m)(tt.fromPlayers)
+             (0, TG.g)(ZZ.fromPlayers)
```

#### 1320. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15223` → after: `L15181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15181) · [Before (L15223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15223)

```diff
-             Bt("players who reached")
+             QZ("players who reached")
```

#### 1321. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15226` → after: `L15184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15184) · [Before (L15226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15226)

```diff
-             tt.from
+             ZZ.from
```

#### 1322. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15229` → after: `L15187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15187) · [Before (L15229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15229)

```diff
-             Bt("didn't reach")
+             QZ("didn't reach")
```

#### 1323. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15232` → after: `L15190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15190) · [Before (L15232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15232)

```diff
-             St
+             sZ
```

#### 1324. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15234` → after: `L15192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15192) · [Before (L15234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15234)

```diff
-             Yt
+             rZ
```

#### 1325. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15237` → after: `L15195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15195) · [Before (L15237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15237)

```diff
-             Nt
+             GZ
```

#### 1326. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15240` → after: `L15198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15198) · [Before (L15240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15240)

```diff
-             Bt("in 100 players who get to")
+             QZ("in 100 players who get to")
```

#### 1327. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15243` → after: `L15201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15201) · [Before (L15243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15243)

```diff
-             tt.from
+             ZZ.from
```

#### 1328. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15246` → after: `L15204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15204) · [Before (L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15246)

```diff
-             Bt("don't get to")
+             QZ("don't get to")
```

#### 1329. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15249` → after: `L15207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15207) · [Before (L15249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15249)

```diff
-             St
+             sZ
```

#### 1330. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15253` → after: `L15211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15211) · [Before (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15253)

```diff
-             Nt
+             GZ
```

#### 1331. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15256` → after: `L15214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15214) · [Before (L15256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15256)

```diff
-             Bt("of every 100 players who reach")
+             QZ("of every 100 players who reach")
```

#### 1332. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15259` → after: `L15217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15217) · [Before (L15259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15259)

```diff
-             tt.from
+             ZZ.from
```

#### 1333. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15261` → after: `L15219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15219) · [Before (L15261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15261)

```diff
-             (0, qN.m)(tt.fromPlayers)
+             (0, TG.g)(ZZ.fromPlayers)
```

#### 1334. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15263` → after: `L15221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15221) · [Before (L15263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15263)

```diff
-             Bt("don't reach")
+             QZ("don't reach")
```

#### 1335. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15266` → after: `L15224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15224) · [Before (L15266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15266)

```diff
-             St
+             sZ
```

#### 1336. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15268` → after: `L15226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15226) · [Before (L15268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15268)

```diff
-             (0, qN.m)(tt.fromPlayers - tt.lost)
+             (0, TG.g)(ZZ.fromPlayers - ZZ.lost)
```

#### 1337. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15270` → after: `L15228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15228) · [Before (L15270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15270)

```diff
-             Yt
+             rZ
```

#### 1338. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15274` → after: `L15232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15232) · [Before (L15274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15274)

```diff
-             Nt
+             GZ
```

#### 1339. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15277` → after: `L15235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15235) · [Before (L15277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15277)

```diff
-             Bt("of every 100 players who reach")
+             QZ("of every 100 players who reach")
```

#### 1340. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15280` → after: `L15238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15238) · [Before (L15280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15280)

```diff
-             tt.from
+             ZZ.from
```

#### 1341. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15283` → after: `L15241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15241) · [Before (L15283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15283)

```diff
-             Bt("don't reach")
+             QZ("don't reach")
```

#### 1342. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15286` → after: `L15244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15244) · [Before (L15286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15286)

```diff
-             St
+             sZ
```

#### 1343. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15288` → after: `L15246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15246) · [Before (L15288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15288)

```diff
-               (0, qN.m)(tt.lost)
+               (0, TG.g)(ZZ.lost)
```

#### 1344. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15291` → after: `L15249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15249) · [Before (L15291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15291)

```diff
-               Bt("of")
+               QZ("of")
```

#### 1345. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15294` → after: `L15252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15252) · [Before (L15294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15294)

```diff
-               (0, qN.m)(tt.fromPlayers)
+               (0, TG.g)(ZZ.fromPlayers)
```

#### 1346. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15296` → after: `L15254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15254) · [Before (L15296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15296)

```diff
-               Yt
+               rZ
```

#### 1347. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15299` → after: `L15257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15257) · [Before (L15299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15299)

```diff
-             Bt("in")
+             QZ("in")
```

#### 1348. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15302` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15260) · [Before (L15302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15302)

```diff
-             tt.category
+             ZZ.category
```

#### 1349. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15306` → after: `L15264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15264) · [Before (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15306)

```diff
-             (0, qN.m)(tt.count)
+             (0, TG.g)(ZZ.count)
```

#### 1350. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15309` → after: `L15267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15267) · [Before (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15309)

```diff
-             Bt("of")
+             QZ("of")
```

#### 1351. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15312` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15270) · [Before (L15312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15312)

```diff
-             (0, qN.m)(tt.total)
+             (0, TG.g)(ZZ.total)
```

#### 1352. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15314` → after: `L15272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15272) · [Before (L15314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15314)

```diff
-           `:null,gt=fZ(tt.count,tt.total),Lt=wZ(tt.death,Bt);return rt?{label:2*tt.count>tt.total?Bt("Most deaths"):Bt("Many deaths"),parts:[null!==Nt&&void 0!==Nt?Nt:`
+           `:null,pZ=Ko(ZZ.count,ZZ.total),yZ=ho(ZZ.death,QZ);return fZ?{label:2*ZZ.count>ZZ.total?QZ("Most deaths"):QZ("Many deaths"),parts:[null!==GZ&&void 0!==GZ?GZ:`
```

#### 1353. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15316` → after: `L15274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15274) · [Before (L15316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15316)

```diff
-             gt
+             pZ
```

#### 1354. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15319` → after: `L15277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15277) · [Before (L15319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15319)

```diff
-             Bt("in 100")
+             QZ("in 100")
```

#### 1355. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15323` → after: `L15281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15281) · [Before (L15323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15323)

```diff
-             Bt("happen near")
+             QZ("happen near")
```

#### 1356. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15326` → after: `L15284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15284) · [Before (L15326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15326)

```diff
-             XZ(tt.square)
+             qo(ZZ.square)
```

#### 1357. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15329` → after: `L15287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15287) · [Before (L15329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15329)

```diff
-             St
+             sZ
```

#### 1358. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15333` → after: `L15291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15291) · [Before (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15333)

```diff
-             Bt("Death hotspot")
+             QZ("Death hotspot")
```

#### 1359. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15336` → after: `L15294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15294) · [Before (L15336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15336)

```diff
-             St
+             sZ
```

#### 1360. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15338` → after: `L15296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15296) · [Before (L15338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15338)

```diff
-           `,parts:[null!==Nt&&void 0!==Nt?Nt:`
+           `,parts:[null!==GZ&&void 0!==GZ?GZ:`
```

#### 1361. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15340` → after: `L15298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15298) · [Before (L15340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15340)

```diff
-             gt
+             pZ
```

#### 1362. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15343` → after: `L15301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15301) · [Before (L15343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15343)

```diff
-             Bt("of every 100")
+             QZ("of every 100")
```

#### 1363. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15347` → after: `L15305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15305) · [Before (L15347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15347)

```diff
-             St
+             sZ
```

#### 1364. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15350` → after: `L15308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15308) · [Before (L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15350)

```diff
-             Bt("in the past week happened at")
+             QZ("in the past week happened at")
```

#### 1365. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15353` → after: `L15311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15311) · [Before (L15353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15353)

```diff
-             ZZ(tt.square)
+             uo(ZZ.square)
```

#### 1366. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15357` → after: `L15315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15315) · [Before (L15357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15357)

```diff
-             Bt("in")
+             QZ("in")
```

#### 1367. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15360` → after: `L15318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15318) · [Before (L15360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15360)

```diff
-             tt.category
+             ZZ.category
```

#### 1368. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15364` → after: `L15322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15322) · [Before (L15364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15364)

```diff
-             Bt("near")
+             QZ("near")
```

#### 1369. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15367` → after: `L15325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15325) · [Before (L15367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15367)

```diff
-             XZ(tt.square)
+             qo(ZZ.square)
```

#### 1370. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15370` → after: `L15328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15328) · [Before (L15370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15370)

```diff
-             kt
+             aZ
```

#### 1371. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15372` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15330) · [Before (L15372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15372)

```diff
-             St
+             sZ
```

#### 1372. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15375` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15333) · [Before (L15375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15375)

```diff
-             Bt("in 100 minutes of play")
+             QZ("in 100 minutes of play")
```

#### 1373. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15379` → after: `L15337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15337) · [Before (L15379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15379)

```diff
-             ZZ(rt, !1)
+             uo(fZ, !1)
```

#### 1374. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15381` → after: `L15339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15339) · [Before (L15381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15381)

```diff
-               fZ(kt, 1)
+               Ko(aZ, 1)
```

#### 1375. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15384` → after: `L15342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15342) · [Before (L15384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15384)

```diff
-               Bt("of 100")
+               QZ("of 100")
```

#### 1376. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15387` → after: `L15345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15345) · [Before (L15387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15387)

```diff
-             Bt("Busiest place")
+             QZ("Busiest place")
```

#### 1377. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15390` → after: `L15348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15348) · [Before (L15390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15390)

```diff
-             kt
+             aZ
```

#### 1378. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15394` → after: `L15352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15352) · [Before (L15394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15394)

```diff
-             ZZ(tt.square)
+             uo(ZZ.square)
```

#### 1379. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15396` → after: `L15354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15354) · [Before (L15396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15396)

```diff
-             Bt("with")
+             QZ("with")
```

#### 1380. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15399` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15357) · [Before (L15399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15399)

```diff
-             St
+             sZ
```

#### 1381. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15402` → after: `L15360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15360) · [Before (L15402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15402)

```diff
-             Bt("of every 100 minutes played")
+             QZ("of every 100 minutes played")
```

#### 1382. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15405` → after: `L15363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15363) · [Before (L15405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15405)

```diff
-             0 === Nt.length ? "" : `; ${Bt("next busiest")}: ${Nt.join(", ")}`
+             0 === GZ.length ? "" : `; ${QZ("next busiest")}: ${GZ.join(", ")}`
```

#### 1383. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15409` → after: `L15367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15367) · [Before (L15409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15409)

```diff
-             kt
+             aZ
```

#### 1384. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15411` → after: `L15369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15369) · [Before (L15411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15411)

```diff
-             (0, qN.m)(St)
+             (0, TG.g)(sZ)
```

#### 1385. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15414` → after: `L15372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15372) · [Before (L15414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15414)

```diff
-             0 === rt ? ` ${Bt("players")}` : ""
+             0 === fZ ? ` ${QZ("players")}` : ""
```

#### 1386. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15418` → after: `L15376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15376) · [Before (L15418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15418)

```diff
-             Bt("Players per")
+             QZ("Players per")
```

#### 1387. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15421` → after: `L15379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15379) · [Before (L15421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15421)

```diff
-             tt.eventType
+             ZZ.eventType
```

#### 1388. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15424` → after: `L15382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15382) · [Before (L15424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15424)

```diff
-             Bt("event")
+             QZ("event")
```

#### 1389. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15428` → after: `L15386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15386) · [Before (L15428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15428)

```diff
-             Bt("Players at each")
+             QZ("Players at each")
```

#### 1390. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15431` → after: `L15389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15389) · [Before (L15431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15431)

```diff
-             tt.eventType
+             ZZ.eventType
```

#### 1391. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15434` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15392) · [Before (L15434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15434)

```diff
-             KZ(Nt.from, Nt.to)
+             vo(GZ.from, GZ.to)
```

#### 1392. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15437` → after: `L15395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15395) · [Before (L15437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15437)

```diff
-             Nt.isOrLater ? ` ${Bt("or later")}` : ""
+             GZ.isOrLater ? ` ${QZ("or later")}` : ""
```

#### 1393. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15440` → after: `L15398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15398) · [Before (L15440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15440)

```diff
-             Bt("loses the most")
+             QZ("loses the most")
```

#### 1394. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15442` → after: `L15400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15400) · [Before (L15442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15442)

```diff
-             (0, qN.m)(Nt.fromPlayers)
+             (0, TG.g)(GZ.fromPlayers)
```

#### 1395. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15445` → after: `L15403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15403) · [Before (L15445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15445)

```diff
-             (0, qN.m)(Nt.reached)
+             (0, TG.g)(GZ.reached)
```

#### 1396. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15448` → after: `L15406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15406) · [Before (L15448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15448)

```diff
-             Bt("players")
+             QZ("players")
```

#### 1397. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15452` → after: `L15410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15410) · [Before (L15452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15452)

```diff
-             St
+             sZ
```

#### 1398. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15454` → after: `L15412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15412) · [Before (L15454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15454)

```diff
-             rt.join(", ")
+             fZ.join(", ")
```

#### 1399. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15457` → after: `L15415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15415) · [Before (L15457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15457)

```diff
-             tt.hasMore ? ", \u2026" : ""
+             ZZ.hasMore ? ", \u2026" : ""
```

#### 1400. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15460` → after: `L15418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15418) · [Before (L15460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15460)

```diff
-             gt
+             pZ
```

#### 1401. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15464` → after: `L15422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15422) · [Before (L15464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15464)

```diff
-             St
+             sZ
```

#### 1402. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15467` → after: `L15425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15425) · [Before (L15467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15467)

```diff
-             Bt("This line, first inside")
+             QZ("This line, first inside")
```

#### 1403. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15470` → after: `L15428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15428) · [Before (L15470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15470)

```diff
-             Bt("would log it")
+             QZ("would log it")
```

#### 1404. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15473` → after: `L15431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15431) · [Before (L15473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15473)

```diff
-             Bt("between minute")
+             QZ("between minute")
```

#### 1405. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15476` → after: `L15434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15434) · [Before (L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15476)

```diff
-             tt.minute - 1
+             ZZ.minute - 1
```

#### 1406. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15479` → after: `L15437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15437) · [Before (L15479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15479)

```diff
-             Bt("and")
+             QZ("and")
```

#### 1407. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15482` → after: `L15440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15440) · [Before (L15482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15482)

```diff
-             tt.minute
+             ZZ.minute
```

#### 1408. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15486` → after: `L15444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15444) · [Before (L15486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15486)

```diff
-             Bt("Minute")
+             QZ("Minute")
```

#### 1409. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15489` → after: `L15447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15447) · [Before (L15489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15489)

```diff
-             tt.minute
+             ZZ.minute
```

#### 1410. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15493` → after: `L15451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15451) · [Before (L15493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15493)

```diff
-             tt.ended
+             ZZ.ended
```

#### 1411. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15496` → after: `L15454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15454) · [Before (L15496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15496)

```diff
-             Bt("in 100 plays end")
+             QZ("in 100 plays end")
```

#### 1412. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15499` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15457) · [Before (L15499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15499)

```diff
-             kt
+             aZ
```

#### 1413. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15501` → after: `L15459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15459) · [Before (L15501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15501)

```diff
-             Bt("most games")
+             QZ("most games")
```

#### 1414. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15503` → after: `L15461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15461) · [Before (L15503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15503)

```diff
-             tt.typicalEnded
+             ZZ.typicalEnded
```

#### 1415. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15506` → after: `L15464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15464) · [Before (L15506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15506)

```diff
-             tt.ended
+             ZZ.ended
```

#### 1416. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15509` → after: `L15467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15467) · [Before (L15509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15509)

```diff
-             Bt("of every 100 sessions end")
+             QZ("of every 100 sessions end")
```

#### 1417. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15512` → after: `L15470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15470) · [Before (L15512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15512)

```diff
-             kt
+             aZ
```

#### 1418. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15515` → after: `L15473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15473) · [Before (L15515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15515)

```diff
-             Bt("in a typical Bloxd game")
+             QZ("in a typical Bloxd game")
```

#### 1419. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15517` → after: `L15475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15475) · [Before (L15517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15517)

```diff
-             tt.typicalEnded
+             ZZ.typicalEnded
```

#### 1420. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15520` → after: `L15478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15478) · [Before (L15520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15520)

```diff
-             Bt("do")
+             QZ("do")
```

#### 1421. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15524` → after: `L15482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15482) · [Before (L15524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15524)

```diff
-             Bt("Only")
+             QZ("Only")
```

#### 1422. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15527` → after: `L15485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15485) · [Before (L15527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15527)

```diff
-             (0, qN.m)(tt.fewPlayers)
+             (0, TG.g)(ZZ.fewPlayers)
```

#### 1423. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15530` → after: `L15488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15488) · [Before (L15530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15530)

```diff
-             Bt("players this week, so this is a hint.")
+             QZ("players this week, so this is a hint.")
```

#### 1424. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15534` → after: `L15492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15492) · [Before (L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15534)

```diff
-             Bt("Only")
+             QZ("Only")
```

#### 1425. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15537` → after: `L15495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15495) · [Before (L15537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15537)

```diff
-             (0, qN.m)(tt.fewPlayers)
+             (0, TG.g)(ZZ.fewPlayers)
```

#### 1426. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15540` → after: `L15498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15498) · [Before (L15540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15540)

```diff
-             Bt("players this week, so this is a hint:")
+             QZ("players this week, so this is a hint:")
```

#### 1427. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15544` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15502) · [Before (L15544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15544)

```diff
-             gt
+             pZ
```

#### 1428. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15547` → after: `L15505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15505) · [Before (L15547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15547)

```diff
-             St
+             sZ
```

#### 1429. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15549` → after: `L15507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15507) · [Before (L15549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15549)

```diff
-           `,...Nt]:[gt,...kt.parts]}}function jZ(tt,rt){var Bt,kt;const St=null!==(Bt=null===(kt=tt.stats)||void 0===kt?void 0:kt.rankingWindow.uniquePlayers)&&void 0!==Bt?Bt:0;return tt.heatmaps.flatMap((Bt=>Bt.events.flatMap((kt=>{if(!(0,Fd.k)(kt.eventType)||null!==(0,fY.j)(kt. … [truncated]
+           `,...GZ]:[pZ,...aZ.parts]}}function Jo(ZZ,fZ){var QZ,aZ;const sZ=null!==(QZ=null===(aZ=ZZ.stats)||void 0===aZ?void 0:aZ.rankingWindow.uniquePlayers)&&void 0!==QZ?QZ:0;return ZZ.heatmaps.flatMap((QZ=>QZ.events.flatMap((aZ=>{if(!(0,Hg.m)(aZ.eventType)||null!==(0,cr.j)(aZ. … [truncated]
```

#### 1430. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15551` → after: `L15509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15509) · [Before (L15551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15551)

```diff
-             kt.eventType
+             aZ.eventType
```

#### 1431. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15553` → after: `L15511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15511) · [Before (L15553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15553)

```diff
-             kt.eventValue
+             aZ.eventValue
```

#### 1432. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15555` → after: `L15513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15513) · [Before (L15555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15555)

```diff
-           `,selection:LZ(Bt,kt),score:(Lt.count/gt-eK)*St}]}))))}function PZ(tt){var rt,Bt;if((null!==(rt=null===(Bt=tt.stats)||void 0===Bt?void 0:Bt.rankingWindow.uniquePlayers)&&void 0!==rt?rt:0)<VK)return[];const kt=gZ(tt,OU(tt),VK),St=YZ(tt,VK);return[...null===kt?[]:[kt],... … [truncated]
+           `,selection:ao(QZ,aZ),score:(yZ.count/pZ-Yh)*sZ}]}))))}function co(ZZ){var fZ,QZ;if((null!==(fZ=null===(QZ=ZZ.stats)||void 0===QZ?void 0:QZ.rankingWindow.uniquePlayers)&&void 0!==fZ?fZ:0)<Eh)return[];const aZ=Qo(ZZ,AK(ZZ),Eh),sZ=so(ZZ,Eh);return[...null===aZ?[]:[aZ],... … [truncated]
```

#### 1433. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15557` → after: `L15515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15515) · [Before (L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15557)

```diff
-             rt[Bt - 1]
+             fZ[QZ - 1]
```

#### 1434. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15560` → after: `L15518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15518) · [Before (L15560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15560)

```diff
-             tt
+             ZZ
```

#### 1435. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15562` → after: `L15520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15520) · [Before (L15562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15562)

```diff
-           `])).some((tt=>mZ.test(tt)))&&!rt.some((tt=>yZ.test(tt)))}((0,KY.n)(tt.to))&&tt.players>=bZ&&tt.players>=tt.fromPlayers*cZ));if(1!==St.length)return null;const[Nt]=St;return{step:rt.from,fromPlayers:Nt.fromPlayers,event:(0,KY.n)(Nt.to),players:Nt.players}}function aZ(tt … [truncated]
+           `])).some((ZZ=>Wo.test(ZZ)))&&!fZ.some((ZZ=>So.test(ZZ)))}((0,br.k)(ZZ.to))&&ZZ.players>=Ao&&ZZ.players>=ZZ.fromPlayers*bo));if(1!==sZ.length)return null;const[GZ]=sZ;return{step:fZ.from,fromPlayers:GZ.fromPlayers,event:(0,br.k)(GZ.to),players:GZ.players}}function Mo(ZZ … [truncated]
```

#### 1436. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15564-L15565` → after: `L15522-L15523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15522-L15523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15522-L15523) · [Before (L15564-L15565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15564-L15565)

```diff
-             gt.params[St]
-           })`;return zx(Nt,gt.callback,gt.params[rt],Bt,Lt,kt)}}function HZ(tt){return rt=>{const Bt=Hx(rt,[]);return null!==Bt&&tt.test(Bt.code)?Bt:null}}const vZ=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),IZ=new Set(["e … [truncated]
+             pZ.params[sZ]
+           })`;return RI(GZ,pZ.callback,pZ.params[fZ],QZ,yZ,aZ)}}function Fo(ZZ){return fZ=>{const QZ=wI(fZ,[]);return null!==QZ&&ZZ.test(QZ.code)?QZ:null}}const To=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),Ro=new Set(["e … [truncated]
```

#### 1437. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15567` → after: `L15525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15525) · [Before (L15567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15567)

```diff
-             rt("and")
+             fZ("and")
```

#### 1438. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15569` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15527) · [Before (L15569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15569)

```diff
-           `:", "],{code:Bt}]))}const gX=3;const LX=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,YX=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,DX=3,dX=.15,xX=5,nX=.1,UX=3,MX=3,iX=2;function WX( … [truncated]
+           `:", "],{code:QZ}]))}const sn=3;const Gn=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,pn=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,yn=3,rn=.15,Nn=5,gn=.1,In=3,Cn=3,Kn=2;function vn( … [truncated]
```

#### 1439. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15571` → after: `L15529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15529) · [Before (L15571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15571)

```diff
-             tt
+             ZZ
```

#### 1440. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15574` → after: `L15532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15532) · [Before (L15574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15574)

```diff
-             rt
+             fZ
```

#### 1441. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15576` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15534) · [Before (L15576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15576)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function ZX(tt,rt){return tt.filter((tt=>tt.fromPlayers>=Math.max(xX,rt*nX)&&1-tt.reached/tt.fromPlayers>dX)).sort(((tt,rt)=>tt.reached/tt.fromPlayers-rt.reached/rt.fromPlayers||rt.fromPlayers-rt.reached-(tt.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function zn(ZZ,fZ){return ZZ.filter((ZZ=>ZZ.fromPlayers>=Math.max(Nn,fZ*gn)&&1-ZZ.reached/ZZ.fromPlayers>rn)).sort(((ZZ,fZ)=>ZZ.reached/ZZ.fromPlayers-fZ.reached/fZ.fromPlayers||fZ.fromPlayers-fZ.reached-(ZZ.fro … [truncated]
```

#### 1442. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15578` → after: `L15536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15536) · [Before (L15578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15578)

```diff
-             Yt.from.split(" / ").slice(0, -1).join(" / ")
+             rZ.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1443. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15580` → after: `L15538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15538) · [Before (L15580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15580)

```diff
-             tt.type
+             ZZ.type
```

#### 1444. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15582` → after: `L15540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15540) · [Before (L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15582)

```diff
-           `,kt=null!==(gt=Nt.get(Bt))&&void 0!==gt?gt:{steps:[],firstPlayers:0,lastFrom:Yt.from,lastNumber:-1/0};kt.steps.push({from:fX(Yt.from),to:fX(Yt.to),fromPlayers:Yt.fromPlayers,reached:Yt.players,isEnd:!1}),kt.firstPlayers=Math.max(kt.firstPlayers,Yt.fromPlayers),rt.to>kt … [truncated]
+           `,aZ=null!==(pZ=GZ.get(QZ))&&void 0!==pZ?pZ:{steps:[],firstPlayers:0,lastFrom:rZ.from,lastNumber:-1/0};aZ.steps.push({from:un(rZ.from),to:un(rZ.to),fromPlayers:rZ.fromPlayers,reached:rZ.players,isEnd:!1}),aZ.firstPlayers=Math.max(aZ.firstPlayers,rZ.fromPlayers),fZ.to>aZ … [truncated]
```

#### 1445. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15584` → after: `L15542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15542) · [Before (L15584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15584)

```diff
-             rt.type
+             fZ.type
```

#### 1446. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15587` → after: `L15545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15545) · [Before (L15587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15587)

```diff
-             rt.value
+             fZ.value
```

#### 1447. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15589-L15590` → after: `L15547-L15548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15547-L15548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15547-L15548) · [Before (L15589-L15590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15589-L15590)

```diff
-           `)})),Bt=void 0===tt?Yt.steps:[...Yt.steps,{from:fX(tt.from),to:fX(tt.to),fromPlayers:tt.fromPlayers,reached:tt.players,isEnd:!0}];Bt.length>=DX&&Yt.firstPlayers>=rt&&(null===Lt||Yt.firstPlayers>Lt.firstPlayers)&&(Lt={steps:Bt,firstPlayers:Yt.firstPlayers})}return Lt}(t … [truncated]
-             rt.toLocaleString("en-US")
+           `)})),QZ=void 0===ZZ?rZ.steps:[...rZ.steps,{from:un(ZZ.from),to:un(ZZ.to),fromPlayers:ZZ.fromPlayers,reached:ZZ.players,isEnd:!0}];QZ.length>=yn&&rZ.firstPlayers>=fZ&&(null===yZ||rZ.firstPlayers>yZ.firstPlayers)&&(yZ={steps:QZ,firstPlayers:rZ.firstPlayers})}return yZ}(Z … [truncated]
+             fZ.toLocaleString("en-US")
```

#### 1448. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15592` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15550) · [Before (L15592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15592)

```diff
-             rt
+             fZ
```

#### 1449. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15595` → after: `L15553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15553) · [Before (L15595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15595)

```diff
-             Bt(tt.fromPlayers)
+             QZ(ZZ.fromPlayers)
```

#### 1450. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15598-L15599` → after: `L15556-L15557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15556-L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15556-L15557) · [Before (L15598-L15599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15598-L15599)

```diff
-             Bt(tt.reached)
-           }( ? ![\\d] | [, .]\\ d)`);return(0,zN.d)(rt,kt,(0,zN.l)("\\d,.")).length>0}(tt,Bt))).slice(0,"young"===kt?0:BM(kt)?iX:MX)}function cX(tt,rt,Bt,kt){const St=BM(Bt),Nt=rt[0]===tt.steps[0],gt=kt(Nt?"Hardest steps":"Next hardest steps"),Lt="week"===tt.since?kt("past week") … [truncated]
+             QZ(ZZ.reached)
+           }( ? ![\\d] | [, .]\\ d)`);return(0,RG.h)(fZ,aZ,(0,RG.k)("\\d,.")).length>0}(ZZ,QZ))).slice(0,"young"===aZ?0:Qv(aZ)?Kn:Cn)}function Sn(ZZ,fZ,QZ,aZ){const sZ=Qv(QZ),GZ=fZ[0]===ZZ.steps[0],pZ=aZ(GZ?"Hardest steps":"Next hardest steps"),yZ="week"===ZZ.since?aZ("past week") … [truncated]
```

#### 1451. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15601` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15559) · [Before (L15601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15601)

```diff
-             gt
+             pZ
```

#### 1452. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15603` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15561) · [Before (L15603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15603)

```diff
-             Lt
+             yZ
```

#### 1453. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15606` → after: `L15564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15564) · [Before (L15606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15606)

```diff
-             kt("get to")
+             aZ("get to")
```

#### 1454. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15609` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15567) · [Before (L15609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15609)

```diff
-             rt.to
+             fZ.to
```

#### 1455. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15613` → after: `L15571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15571) · [Before (L15613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15613)

```diff
-             tt.isFew ? `${(0,qN.m)(Nt)} ${kt("of the")} ${(0,qN.m)(rt.fromPlayers)}` : `${gt=Nt,Lt=rt.fromPlayers,String(gt>0?Math.max(1,Math.round(gt/Lt*100)):0)} ${kt("in 100")}`
+             ZZ.isFew ? `${(0,TG.g)(GZ)} ${aZ("of the")} ${(0,TG.g)(fZ.fromPlayers)}` : `${pZ=GZ,yZ=fZ.fromPlayers,String(pZ>0?Math.max(1,Math.round(pZ/yZ*100)):0)} ${aZ("in 100")}`
```

#### 1456. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15616` → after: `L15574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15574) · [Before (L15616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15616)

```diff
-             kt("players who get to")
+             aZ("players who get to")
```

#### 1457. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15619` → after: `L15577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15577) · [Before (L15619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15619)

```diff
-             rt.from
+             fZ.from
```

#### 1458. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15622` → after: `L15580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15580) · [Before (L15622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15622)

```diff
-             kt("don't")
+             aZ("don't")
```

#### 1459. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15625` → after: `L15583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15583) · [Before (L15625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15625)

```diff
-             St
+             sZ
```

#### 1460. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15627` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15585) · [Before (L15627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15627)

```diff
-           `,Yt]}}var gt,Lt;const Dt=tt.isFew?(0,qN.m)(Nt):`
+           `,rZ]}}var pZ,yZ;const NZ=ZZ.isFew?(0,TG.g)(GZ):`
```

#### 1461. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15629` → after: `L15587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15587) · [Before (L15629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15629)

```diff
-             Math.round(Nt / rt.fromPlayers * 100)
+             Math.round(GZ / fZ.fromPlayers * 100)
```

#### 1462. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15632` → after: `L15590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15590) · [Before (L15632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15632)

```diff
-             (0, qN.m)(rt.fromPlayers)
+             (0, TG.g)(fZ.fromPlayers)
```

#### 1463. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15635` → after: `L15593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15593) · [Before (L15635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15635)

```diff
-             (0, qN.m)(rt.reached)
+             (0, TG.g)(fZ.reached)
```

#### 1464. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15638` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15596) · [Before (L15638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15638)

```diff
-             kt("players")
+             aZ("players")
```

#### 1465. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15640` → after: `L15598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15598) · [Before (L15640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15640)

```diff
-               Dt
+               NZ
```

#### 1466. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15643-L15644` → after: `L15601-L15602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15601-L15602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15601-L15602) · [Before (L15643-L15644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15643-L15644)

```diff
-               kt("get no further")
-             }) `,Yt]}}))}}const bX=10,mX=.25,yX=.9,FX=20,pX=.15,aX=5,sX=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,CX=3,VX=3,TX=2,uX=5,JX=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
+               aZ("get no further")
+             }) `,rZ]}}))}}const Ln=10,en=.25,Mn=.9,Xn=20,dn=.15,En=5,tn=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,Hn=3,Pn=3,Un=2,kn=5,Vn=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
```

#### 1467. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15646` → after: `L15604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15604) · [Before (L15646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15646)

```diff
-             tt.eventType
+             ZZ.eventType
```

#### 1468. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15649` → after: `L15607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15607) · [Before (L15649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15649)

```diff
-             Bt
+             QZ
```

#### 1469. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15651` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15609) · [Before (L15651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15651)

```diff
-           `))})))return null;const rt=Object.fromEntries(tt.values.map((tt=>{let{value:rt,players:Bt}=tt;return[rt,Bt]}))),Bt=nn({[tt.gameCategory]:{[tt.eventType]:rt}},aX)[0];if(void 0===Bt)return null;const kt=Bt.steps.filter((tt=>tt.from.players>=aX&&1-tt.share>pX)).sort(((tt, … [truncated]
+           `))})))return null;const fZ=Object.fromEntries(ZZ.values.map((ZZ=>{let{value:fZ,players:QZ}=ZZ;return[fZ,QZ]}))),QZ=uC({[ZZ.gameCategory]:{[ZZ.eventType]:fZ}},En)[0];if(void 0===QZ)return null;const aZ=QZ.steps.filter((ZZ=>ZZ.from.players>=En&&1-ZZ.share>dn)).sort(((ZZ, … [truncated]
```

#### 1470. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15653` → after: `L15611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15611) · [Before (L15653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15653)

```diff
-             it
+             uZ
```

#### 1471. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15655` → after: `L15613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15613) · [Before (L15655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15655)

```diff
-             Wt
+             qZ
```

#### 1472. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15657` → after: `L15615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15615) · [Before (L15657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15657)

```diff
-           `);var it,Wt;const ft="numbers"===dt.kind?"eventValues":"spot"===dt.kind?"heatmap":"playersPerEvent";return[{name:Mt,eventType:rt.eventType,players:Lt,names:zX(rt.eventType,rt.values.map((tt=>{let{value:rt}=tt;return rt}))),valueKeys:rt.values.flatMap((tt=>{let{value:rt … [truncated]
+           `);var uZ,qZ;const zZ="numbers"===gZ.kind?"eventValues":"spot"===gZ.kind?"heatmap":"playersPerEvent";return[{name:vZ,eventType:fZ.eventType,players:yZ,names:On(fZ.eventType,fZ.values.map((ZZ=>{let{value:fZ}=ZZ;return fZ}))),valueKeys:fZ.values.flatMap((ZZ=>{let{value:fZ … [truncated]
```

#### 1473. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15659` → after: `L15617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15617) · [Before (L15659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15659)

```diff
-             (0, qN.J)(rt)
+             (0, TG.G)(fZ)
```

#### 1474. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15661` → after: `L15619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15619) · [Before (L15661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15661)

```diff
-           `;return tt.names.some((tt=>{const rt=(0,qN.J)(tt);return""!==rt&&(Bt.includes(`
+           `;return ZZ.names.some((ZZ=>{const fZ=(0,TG.G)(ZZ);return""!==fZ&&(QZ.includes(`
```

#### 1475. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15663` → after: `L15621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15621) · [Before (L15663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15663)

```diff
-             rt
+             fZ
```

#### 1476. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15667` → after: `L15625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15625) · [Before (L15667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15667)

```diff
-             rt
+             fZ
```

#### 1477. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15671` → after: `L15629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15629) · [Before (L15671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15671)

```diff
-             rt
+             fZ
```

#### 1478. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15673` → after: `L15631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15631) · [Before (L15673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15673)

```diff
-           es `))}))}function HX(tt,rt){const Bt=tt.valueKeys.length<=rt.valueKeys.length?tt:rt,kt=new Set(Bt===tt?rt.valueKeys:tt.valueKeys),St=Bt.valueKeys.filter((tt=>kt.has(tt))).length;return St>0&&2*St>=Bt.valueKeys.length}function vX(tt,rt,Bt){const kt="young"===rt,St={stat … [truncated]
+           es `))}))}function mn(ZZ,fZ){const QZ=ZZ.valueKeys.length<=fZ.valueKeys.length?ZZ:fZ,aZ=new Set(QZ===ZZ?fZ.valueKeys:ZZ.valueKeys),sZ=QZ.valueKeys.filter((ZZ=>aZ.has(ZZ))).length;return sZ>0&&2*sZ>=QZ.valueKeys.length}function xn(ZZ,fZ,QZ){const aZ="young"===fZ,sZ={stat … [truncated]
```

#### 1479. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15675` → after: `L15633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15633) · [Before (L15675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15675)

```diff
-             IX(tt, kt, Nt, Bt)
+             wn(ZZ, aZ, GZ, QZ)
```

#### 1480. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15679` → after: `L15637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15637) · [Before (L15679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15679)

```diff
-             (0, qN.m)(St.players)
+             (0, TG.g)(sZ.players)
```

#### 1481. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15682` → after: `L15640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15640) · [Before (L15682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15682)

```diff
-             kt("players so far")
+             aZ("players so far")
```

#### 1482. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15686` → after: `L15644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15644) · [Before (L15686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15686)

```diff
-             (0, qN.m)(St.players)
+             (0, TG.g)(sZ.players)
```

#### 1483. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15689` → after: `L15647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15647) · [Before (L15689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15689)

```diff
-             kt("players sent it")
+             aZ("players sent it")
```

#### 1484. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15692` → after: `L15650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15650) · [Before (L15692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15692)

```diff
-             Bt
+             QZ
```

#### 1485. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15696` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15654) · [Before (L15696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15696)

```diff
-             St
+             sZ
```

#### 1486. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15698` → after: `L15656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15656) · [Before (L15698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15698)

```diff
-             (0, qN.m)(Nt)
+             (0, TG.g)(GZ)
```

#### 1487. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15701` → after: `L15659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15659) · [Before (L15701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15701)

```diff
-             0 === Bt || rt ? ` ${kt("players")}` : ""
+             0 === QZ || fZ ? ` ${aZ("players")}` : ""
```

#### 1488. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15705` → after: `L15663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15663) · [Before (L15705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15705)

```diff
-             tt.join(", ")
+             ZZ.join(", ")
```

#### 1489. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15708` → after: `L15666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15666) · [Before (L15708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15708)

```diff
-             St.hasMore ? ", \u2026" : ""
+             sZ.hasMore ? ", \u2026" : ""
```

#### 1490. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15712` → after: `L15670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15670) · [Before (L15712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15712)

```diff
-             Nt
+             GZ
```

#### 1491. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15714` → after: `L15672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15672) · [Before (L15714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15714)

```diff
-             Bt
+             QZ
```

#### 1492. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15717` → after: `L15675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15675) · [Before (L15717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15717)

```diff
-             Nt
+             GZ
```

#### 1493. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15719` → after: `L15677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15677) · [Before (L15719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15719)

```diff
-               Bt
+               QZ
```

#### 1494. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15722` → after: `L15680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15680) · [Before (L15722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15722)

```diff
-               St.isFirstAndLast ? "" : `, ${kt("most first")}`
+               sZ.isFirstAndLast ? "" : `, ${aZ("most first")}`
```

#### 1495. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15725` → after: `L15683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15683) · [Before (L15725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15725)

```diff
-             St.to
+             sZ.to
```

#### 1496. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15728` → after: `L15686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15686) · [Before (L15728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15728)

```diff
-             kt("or later")
+             aZ("or later")
```

#### 1497. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15732` → after: `L15690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15690) · [Before (L15732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15732)

```diff
-             (0, qN.m)(St.fromPlayers)
+             (0, TG.g)(sZ.fromPlayers)
```

#### 1498. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15735` → after: `L15693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15693) · [Before (L15735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15735)

```diff
-             kt("players got to")
+             aZ("players got to")
```

#### 1499. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15738` → after: `L15696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15696) · [Before (L15738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15738)

```diff
-             St.from
+             sZ.from
```

#### 1500. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15740` → after: `L15698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15698) · [Before (L15740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15740)

```diff
-             kt("only")
+             aZ("only")
```

#### 1501. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15743` → after: `L15701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15701) · [Before (L15743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15743)

```diff
-             (0, qN.m)(St.reached)
+             (0, TG.g)(sZ.reached)
```

#### 1502. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15746` → after: `L15704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15704) · [Before (L15746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15746)

```diff
-             kt("got to")
+             aZ("got to")
```

#### 1503. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15749` → after: `L15707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15707) · [Before (L15749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15749)

```diff
-             tt
+             ZZ
```

#### 1504. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15751` → after: `L15709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15709) · [Before (L15751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15751)

```diff
-             Bt
+             QZ
```

#### 1505. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15754` → after: `L15712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15712) · [Before (L15754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15754)

```diff
-             St.from
+             sZ.from
```

#### 1506. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15757` → after: `L15715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15715) · [Before (L15757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15757)

```diff
-             tt
+             ZZ
```

#### 1507. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15760` → after: `L15718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15718) · [Before (L15760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15760)

```diff
-             kt("loses the most")
+             aZ("loses the most")
```

#### 1508. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15762` → after: `L15720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15720) · [Before (L15762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15762)

```diff
-             (0, qN.m)(St.fromPlayers)
+             (0, TG.g)(sZ.fromPlayers)
```

#### 1509. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15765` → after: `L15723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15723) · [Before (L15765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15765)

```diff
-             (0, qN.m)(St.reached)
+             (0, TG.g)(sZ.reached)
```

#### 1510. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15768` → after: `L15726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15726) · [Before (L15768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15768)

```diff
-             kt("players")
+             aZ("players")
```

#### 1511. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15770` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15728) · [Before (L15770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15770)

```diff
-             Bt
+             QZ
```

#### 1512. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15772` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15730) · [Before (L15772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15772)

```diff
-             kt("few players")
+             aZ("few players")
```

#### 1513. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15776` → after: `L15734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15734) · [Before (L15776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15776)

```diff
-             kt("the usual number is about")
+             aZ("the usual number is about")
```

#### 1514. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15779` → after: `L15737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15737) · [Before (L15779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15779)

```diff
-             rN(St.median)
+             sG(sZ.median)
```

#### 1515. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15781` → after: `L15739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15739) · [Before (L15781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15781)

```diff
-             kt("this week")
+             aZ("this week")
```

#### 1516. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15784` → after: `L15742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15742) · [Before (L15784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15784)

```diff
-             kt("the middle number this week is")
+             aZ("the middle number this week is")
```

#### 1517. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15787` → after: `L15745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15745) · [Before (L15787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15787)

```diff
-             rN(St.median)
+             sG(sZ.median)
```

#### 1518. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15789` → after: `L15747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15747) · [Before (L15789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15789)

```diff
-             kt("and half are between")
+             aZ("and half are between")
```

#### 1519. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15792` → after: `L15750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15750) · [Before (L15792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15792)

```diff
-             rN(St.p25)
+             sG(sZ.p25)
```

#### 1520. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15795` → after: `L15753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15753) · [Before (L15795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15795)

```diff
-             kt("and")
+             aZ("and")
```

#### 1521. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15798` → after: `L15756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15756) · [Before (L15798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15798)

```diff
-             rN(St.p75)
+             sG(sZ.p75)
```

#### 1522. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15800` → after: `L15758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15758) · [Before (L15800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15800)

```diff
-               (0, qN.m)(St.players)
+               (0, TG.g)(sZ.players)
```

#### 1523. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15803` → after: `L15761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15761) · [Before (L15803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15803)

```diff
-               kt("players")
+               aZ("players")
```

#### 1524. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15806` → after: `L15764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15764) · [Before (L15806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15806)

```diff
-               tt
+               ZZ
```

#### 1525. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15809` → after: `L15767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15767) · [Before (L15809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15809)

```diff
-             2 * St.count > St.total ? kt("most happen near") : kt("lots happen near")
+             2 * sZ.count > sZ.total ? aZ("most happen near") : aZ("lots happen near")
```

#### 1526. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15812` → after: `L15770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15770) · [Before (L15812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15812)

```diff
-             St.x + tt
+             sZ.x + ZZ
```

#### 1527. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15814` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15772) · [Before (L15814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15814)

```diff
-             St.z + tt
+             sZ.z + ZZ
```

#### 1528. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15816` → after: `L15774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15774) · [Before (L15816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15816)

```diff
-             kt("this week")
+             aZ("this week")
```

#### 1529. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15819-L15822` → after: `L15777-L15780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15777-L15780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15777-L15780) · [Before (L15819-L15822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15819-L15822)

```diff
-             function(tt, rt) {
-               const Bt = rt > 0 ? Math.round(tt / rt * 100) : 0;
-               return String(tt > 0 ? Math.max(1, Bt) : 0)
-             }(St.count, St.total)
+             function(ZZ, fZ) {
+               const QZ = fZ > 0 ? Math.round(ZZ / fZ * 100) : 0;
+               return String(ZZ > 0 ? Math.max(1, QZ) : 0)
+             }(sZ.count, sZ.total)
```

#### 1530. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15825` → after: `L15783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15783) · [Before (L15825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15825)

```diff
-             kt("of every 100 in the past week happened at")
+             aZ("of every 100 in the past week happened at")
```

#### 1531. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15828` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15786) · [Before (L15828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15828)

```diff
-             St.x
+             sZ.x
```

#### 1532. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15831` → after: `L15789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15789) · [Before (L15831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15831)

```diff
-             kt("to")
+             aZ("to")
```

#### 1533. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15834` → after: `L15792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15792) · [Before (L15834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15834)

```diff
-             St.x + tt
+             sZ.x + ZZ
```

#### 1534. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15836` → after: `L15794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15794) · [Before (L15836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15836)

```diff
-             St.z
+             sZ.z
```

#### 1535. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15839` → after: `L15797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15797) · [Before (L15839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15839)

```diff
-             kt("to")
+             aZ("to")
```

#### 1536. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15842` → after: `L15800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15800) · [Before (L15842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15842)

```diff
-             St.z + tt
+             sZ.z + ZZ
```

#### 1537. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15844-L15846` → after: `L15802-L15804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15802-L15804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15802-L15804) · [Before (L15844-L15846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15844-L15846)

```diff
-           `}}}Bt(9843);const GX=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,RX=/(\d+(?:\.\d+)?)\s?%/g,EX=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|don't|did … [truncated]
-             ",xQ=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${dQ}`,"
-             g "),nQ=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|win … [truncated]
+           `}}}QZ(10108);const jn=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,Bn=/(\d+(?:\.\d+)?)\s?%/g,ZJ=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|don't|di … [truncated]
+             ",CJ=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${IJ}`,"
+             g "),KJ=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|win … [truncated]
```

#### 1538. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15862` → after: `L15820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15820) · [Before (L15862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15862)

```diff
-             `]$/g,"")})),...(null!==(rt=tt.calls)&&void 0!==rt?rt:[]).flatMap((tt=>{let{strings:rt}=tt;return rt})),...(null!==(Bt=tt.messages)&&void 0!==Bt?Bt:[]).map((tt=>{let{text:rt}=tt;return rt})),...tt.playerText,...tt.events.flatMap((tt=>{let{eventType:rt,values:Bt}=tt;re … [truncated]
+             `]$/g,"")})),...(null!==(fZ=ZZ.calls)&&void 0!==fZ?fZ:[]).flatMap((ZZ=>{let{strings:fZ}=ZZ;return fZ})),...(null!==(QZ=ZZ.messages)&&void 0!==QZ?QZ:[]).map((ZZ=>{let{text:fZ}=ZZ;return fZ})),...ZZ.playerText,...ZZ.events.flatMap((ZZ=>{let{eventType:fZ,values:QZ}=ZZ;re … [truncated]
```

#### 1539. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15867` → after: `L15825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15825) · [Before (L15867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15867)

```diff
-             }( ? ![\\w$])`).test(tt)||(0,zN.d)(tt,new RegExp(`
+             }( ? ![\\w$])`).test(ZZ)||(0,RG.h)(ZZ,new RegExp(`
```

#### 1540. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15871` → after: `L15829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15829) · [Before (L15871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15871)

```diff
-             s *= ( ? ![ => ])`),zN.m).length>0||Qx(tt,rt)||new RegExp(`( ? : ^ | [{
+             s *= ( ? ![ => ])`),RG.o).length>0||AI(ZZ,fZ)||new RegExp(`( ? : ^ | [{
```

#### 1541. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15877` → after: `L15835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15835) · [Before (L15877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15877)

```diff
-                 `,"m").test(tt)}const OQ=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,jQ=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
+                 `,"m").test(ZZ)}const WJ=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,SJ=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
```

#### 1542. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15884` → after: `L15842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15842) · [Before (L15884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15884)

```diff
-                       if (null === tt || null === rt || void 0 === rt || tt.length > qN.w || !tt.includes("/") || ! function(tt) {
+                       if (null === ZZ || null === fZ || void 0 === fZ || ZZ.length > TG.t || !ZZ.includes("/") || ! function(ZZ) {
```

#### 1543. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15892` → after: `L15850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15850) · [Before (L15892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15892)

```diff
-                           return !rt && !Bt && !(0, fY.n)(tt)
+                           return !fZ && !QZ && !(0, cr.m)(ZZ)
```

#### 1544. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15894` → after: `L15852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15852) · [Before (L15894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15894)

```diff
-                       const kt = [...rt.playerText, ...(null !== (Bt = rt.messages) && void 0 !== Bt ? Bt : []).map((tt => {
+                       const aZ = [...fZ.playerText, ...(null !== (QZ = fZ.messages) && void 0 !== QZ ? QZ : []).map((ZZ => {
```

#### 1545. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15903-L15904` → after: `L15861-L15862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15861-L15862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15861-L15862) · [Before (L15903-L15904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15903-L15904)

```diff
-                         const tt = null !== (Nt = null !== (gt = null !== (Lt = Yt[1]) && void 0 !== Lt ? Lt : Yt[2]) && void 0 !== gt ? gt : Yt[3]) && void 0 !== Nt ? Nt : Yt[4];
-                         for (const [rt] of(0, zN.d)(tt, OQ, (0, zN.l)("\\w/:."))) {
+                         const ZZ = null !== (GZ = null !== (pZ = null !== (yZ = rZ[1]) && void 0 !== yZ ? yZ : rZ[2]) && void 0 !== pZ ? pZ : rZ[3]) && void 0 !== GZ ? GZ : rZ[4];
+                         for (const [fZ] of(0, RG.h)(ZZ, WJ, (0, RG.k)("\\w/:."))) {
```

#### 1546. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15913` → after: `L15871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15871) · [Before (L15913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15913)

```diff
-                       return `(?:${tt.split("|").map((tt=>`[${tt[0].toUpperCase()}${tt[0]}]${tt.slice(1)}`)).join("|")})`
+                       return `(?:${ZZ.split("|").map((ZZ=>`[${ZZ[0].toUpperCase()}${ZZ[0]}]${ZZ.slice(1)}`)).join("|")})`
```

#### 1547. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15918` → after: `L15876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15876) · [Before (L15918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15918)

```diff
-                       pQ = `${FQ}(?:\\s+(?:${FQ}|\\d{1,3}))*`,
+                       tJ = `${EJ}(?:\\s+(?:${EJ}|\\d{1,3}))*`,
```

#### 1548. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15923-L15925` → after: `L15881-L15883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15881-L15883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15881-L15883) · [Before (L15923-L15925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15923-L15925)

```diff
-                       TQ = new RegExp(`\\b${mQ}\\s+${yQ}the\\s+((?:(?:${VQ})\\s+){1,3}(?:[a-z]+\\s+)?(?:${aQ}))\\b`, "gi"),
-                       uQ = new RegExp(`\\b${mQ}\\s+${yQ}(?:(the|a|an)\\s+)?(${pQ}(?:\\s+(?:${aQ}))?)(?![\\w'\u2019-])`, "g"),
-                       JQ = new RegExp(`\\b${bQ("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${pQ}(?:\\s+(?:${aQ}))?|(?:(?:${VQ}) … [truncated]
+                       kJ = new RegExp(`\\b${XJ}\\s+${dJ}the\\s+((?:(?:${UJ})\\s+){1,3}(?:[a-z]+\\s+)?(?:${iJ}))\\b`, "gi"),
+                       VJ = new RegExp(`\\b${XJ}\\s+${dJ}(?:(the|a|an)\\s+)?(${tJ}(?:\\s+(?:${iJ}))?)(?![\\w'\u2019-])`, "g"),
+                       DJ = new RegExp(`\\b${MJ("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${tJ}(?:\\s+(?:${iJ}))?|(?:(?:${UJ}) … [truncated]
```

#### 1549. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15937` → after: `L15895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15895) · [Before (L15937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15937)

```diff
-                       return (null !== (rt = null === (Bt = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(tt)) || void 0 === Bt ? void 0 : Bt[1]) && void 0 !== rt ? rt : "").trim()
+                       return (null !== (fZ = null === (QZ = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(ZZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : "").trim()
```

#### 1550. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15941` → after: `L15899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15899) · [Before (L15941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15941)

```diff
-                       return tt.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((tt => "" !== tt)).map((tt => tt.length > 4 && tt.endsWith("ies") ? `${tt.slice(0,-3)}y` : tt.length > 3 && /[^s]s$/.test(tt) ? tt.slice(0, -1) : tt))
+                       return ZZ.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((ZZ => "" !== ZZ)).map((ZZ => ZZ.length > 4 && ZZ.endsWith("ies") ? `${ZZ.slice(0,-3)}y` : ZZ.length > 3 && /[^s]s$/.test(ZZ) ? ZZ.slice(0, -1) : ZZ))
```
