# Changed — Bundle Modifications Report (Part 037 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `37 / 123` (**309** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 036](part-036.md) · [Part 038 →](part-038.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/269.js#L4)

```diff
-   38993: (tt, rt, Bt) => {
+   39473: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/269.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/269.js#L6)

```diff
-       logProfilePictureLayerFailure: () => Nt
+       getLatestPublishedUpdateLog: () => rZ,
+       updateLogsData: () => yZ
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L8-L27` → after: `L9-L2960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L9-L2960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/269.js#L9-L2960) · [Before (L8-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/269.js#L8-L27)

```diff
-     var kt = Bt(1595),
-       St = Bt(39001);
- 
-     function Nt(tt, rt, Bt, Nt) {
-       (0, kt.logClientLineFromEveryPage)("profile picture layer failed to load", {
-         site: "profilePicture",
-         layer: tt,
-         src: rt,
-         outcome: Bt,
-         failures: String(Nt),
-         ...(0, St.deviceLogFields)()
-       })
-     }
-   },
-   39001: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
- ... (4 more removed lines; see GitHub link above)
+     var aZ = QZ(2023),
+       sZ = QZ(544),
+       GZ = QZ(481);
+     const pZ = "\xa0\xa0\xa0\xa0",
+       yZ = [{
+         date: new Date("2026-12-24T17:00:00Z"),
+         title: "New melee crits \u2694\ufe0f",
+         description: "Hit a player who has jumped, while you haven't, and every hit crits until they land!\n\n\ud83c\udfaf Melee head hits no longer crit\n\ud83e\udddf Melee hits on mobs don't crit, unless the game turns it on\n\ud83d\ude48 No jump crits in Hide and Seek",
+         showPopupOnLoad: !1
+       }, {
+         date: new Date("2026-12-23T14:00:00Z"),
+         title: "Featured Game: Killer Mystery \ud83d\udd0d",
+         description: "One of you is the killer. Can you work out who before it's too late?\n\n\ud83d\udd75\ufe0f Find the clues and catch the killer\n\ud83d\udd2a Or be the killer and don't get caught\n\u2b50 Now in Top Games on the home page",
+         image: "killer_mystery.jpg",
+         showIf: "customGamesAllowed",
+         onClickImage: {
+ ... (2936 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L30-L39` → after: `L2963-L2966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2963-L2966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/269.js#L2963-L2966) · [Before (L30-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/269.js#L30-L39)

```diff
-       return "number" === typeof tt && Number.isFinite(tt) && tt > 0 ? String(tt) : "unknown"
-     }
- 
-     function gt() {
-       var tt;
-       return {
-         gpu: null !== (tt = (0, St.x)()) && void 0 !== tt ? tt : "unknown",
-         deviceMemory: Nt((0, kt.r)()),
-         cores: Nt(navigator.hardwareConcurrency)
-       }
+       const fZ = Date.now();
+       let QZ = null;
+       for (const aZ of yZ) aZ.date.getTime() > fZ || void 0 !== aZ.showIf || ZZ && !ZZ(aZ) || (!QZ || aZ.date.getTime() > QZ.date.getTime()) && (QZ = aZ);
+       return QZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [270];
+ export const ids = [270, 271];
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/270.js#L4-L22) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/270.js#L4)

```diff
-   39001: (tt, rt, Bt) => {
+   39477: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       logProfilePictureLayerFailure: () => GZ
+     });
+     var aZ = QZ(1621),
+       sZ = QZ(39482);
+ 
+     function GZ(ZZ, fZ, QZ, GZ) {
+       (0, aZ.logClientLineFromEveryPage)("profile picture layer failed to load", {
+         site: "profilePicture",
+         layer: ZZ,
+         src: fZ,
+         outcome: QZ,
+         failures: String(GZ),
+         ...(0, sZ.deviceLogFields)()
+       })
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8-L9` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/270.js#L26-L27) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/270.js#L8-L9)

```diff
-     var kt = Bt(3094),
-       St = Bt(969);
+     var aZ = QZ(3174),
+       sZ = QZ(965);
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L18-L19` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/270.js#L36-L37) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/270.js#L18-L19)

```diff
-         gpu: null !== (tt = (0, St.x)()) && void 0 !== tt ? tt : "unknown",
-         deviceMemory: Nt((0, kt.r)()),
+         gpu: null !== (ZZ = (0, sZ.y)()) && void 0 !== ZZ ? ZZ : "unknown",
+         deviceMemory: GZ((0, aZ.y)()),
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/271.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/271.js#L2)

```diff
- export const ids = [270, 271];
+ export const ids = [271];
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L297` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/271.js#L4) · [Before (L4-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/271.js#L4-L297)

```diff
-   54522: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       CharacterPreview: () => Xt
-     });
-     var kt = Bt(1313),
-       St = Bt.n(kt),
-       Nt = Bt(69),
-       gt = Bt(5898),
-       Lt = Bt(799),
-       Yt = Bt(4772),
-       Dt = Bt(4675),
-       dt = Bt(39432),
-       xt = Bt(5845),
-       nt = Bt(4688),
-       Ut = Bt(1595),
-       Mt = Bt(4673),
- ... (278 more removed lines; see GitHub link above)
+   39482: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L301-L302` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/271.js#L8-L9) · [Before (L301-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/271.js#L301-L302)

```diff
-     var kt = Bt(3094),
-       St = Bt(969);
+     var aZ = QZ(3174),
+       sZ = QZ(965);
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L311-L312` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/271.js#L18-L19) · [Before (L311-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/271.js#L311-L312)

```diff
-         gpu: null !== (tt = (0, St.x)()) && void 0 !== tt ? tt : "unknown",
-         deviceMemory: Nt((0, kt.r)()),
+         gpu: null !== (ZZ = (0, sZ.y)()) && void 0 !== ZZ ? ZZ : "unknown",
+         deviceMemory: GZ((0, aZ.y)()),
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/272.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/272.js#L2)

```diff
- export const ids = [272];
+ export const ids = [271, 272];
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/272.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/272.js#L4-L6)

```diff
-   39008: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       encode: () => Ct
+   55023: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       CharacterPreview: () => cZ
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L8-L51` → after: `L8-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L8-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/272.js#L8-L210) · [Before (L8-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/272.js#L8-L51)

```diff
-     var kt = (tt => (tt[tt.Border = -1] = "Border", tt[tt.Data = 0] = "Data", tt[tt.Function = 1] = "Function", tt[tt.Position = 2] = "Position", tt[tt.Timing = 3] = "Timing", tt[tt.Alignment = 4] = "Alignment", tt))(kt || {});
-     const St = [1, 0],
-       Nt = [2, 3],
-       gt = [3, 2],
-       Lt = {
-         L: [0, 1],
-         M: St,
-         Q: Nt,
-         H: gt
-       },
-       Yt = /^\d*$/,
-       Dt = /^[A-Z0-9 $%*+./:-]*$/,
-       dt = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       xt = 1,
-       nt = 40,
-       Ut = [
- ... (28 more removed lines; see GitHub link above)
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(74),
+       pZ = QZ(6141),
+       yZ = QZ(764),
+       rZ = QZ(4940),
+       NZ = QZ(4822),
+       gZ = QZ(39895),
+       IZ = QZ(6104),
+       CZ = QZ(116),
+       KZ = QZ(42092),
+       vZ = QZ(4844),
+       uZ = QZ(1621),
+       qZ = QZ(4818),
+       zZ = QZ(4830),
+       hZ = QZ(39482),
+ ... (187 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L54-L93` → after: `L213-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L213-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/272.js#L213-L235) · [Before (L54-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/272.js#L54-L93)

```diff
-         this.mask = kt, this.applyMask(kt), this.drawFormatBits(kt)
-       }
-       size;
-       mask;
-       modules = [];
-       types = [];
-       getModule(tt, rt) {
-         return tt >= 0 && tt < this.size && rt >= 0 && rt < this.size && this.modules[rt][tt]
-       }
-       drawFunctionPatterns() {
-         for (let Bt = 0; Bt < this.size; Bt++) this.setFunctionModule(6, Bt, Bt % 2 === 0, kt.Timing), this.setFunctionModule(Bt, 6, Bt % 2 === 0, kt.Timing);
-         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
-         const tt = this.getAlignmentPatternPositions(),
-           rt = tt.length;
-         for (let Bt = 0; Bt < rt; Bt++)
-           for (let kt = 0; kt < rt; kt++) 0 === Bt && 0 === kt || 0 === Bt && kt === rt - 1 || Bt === rt - 1 && 0 === kt || this.drawAlignmentPattern(tt[Bt], tt[kt]);
- ... (24 more removed lines; see GitHub link above)
+       }), [WZ, AZ, bf]), (0, GZ.useEffect)((() => {
+         const ZZ = IZ.d.register(bZ);
+         let fZ = !0;
+         return (() => {
+           const ZZ = gZ.j.openCharacter(PZ.current, AZ);
+           DZ.current = ZZ, OZ.current = {}, TZ(0), ZZ.ready.then((() => {
+             if (fZ && DZ.current === ZZ) {
+               if (RZ.current++, TZ(RZ.current), sf.current = af.current, void 0 !== af.current && ZZ.setZoom(af.current), 0 !== Qf.current) {
+                 const fZ = NZ.c[AZ];
+                 ZZ.setOrbit({
+                   ...fZ,
+                   yaw: fZ.yaw + Qf.current
+                 })
+               }
+               lZ.current()
+             }
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L95-L102` → after: `L237-L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L237-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/272.js#L237-L382) · [Before (L95-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/272.js#L95-L102)

```diff
-       }
-       drawFinderPattern(tt, rt) {
-         for (let Bt = -4; Bt <= 4; Bt++)
-           for (let St = -4; St <= 4; St++) {
-             const Nt = Math.max(Math.abs(St), Math.abs(Bt)),
-               gt = tt + St,
-               Lt = rt + Bt;
-             gt >= 0 && gt < this.size && Lt >= 0 && Lt < this.size && this.setFunctionModule(gt, Lt, 2 !== Nt && 4 !== Nt, kt.Position)
+       }), []), (0, GZ.useEffect)((() => {
+         DZ.current.setStill(iZ)
+       }), [iZ]), (0, GZ.useEffect)((() => {
+         UZ <= 0 || kZ <= 0 || DZ.current.resize(UZ, kZ, VZ)
+       }), [UZ, kZ, VZ]), (0, GZ.useEffect)((() => {
+         if (!mZ || sf.current === tZ) return;
+         sf.current = tZ;
+         const ZZ = DZ.current;
+         void 0 === tZ ? (ZZ.resetCamera(), ZZ.setOrbit(NZ.c[AZ])) : ZZ.setZoom(tZ)
+       }), [tZ, mZ, AZ]), (0, GZ.useEffect)((() => {
+         if (0 === FZ) return;
+         const ZZ = OZ.current;
+         for (const fZ of yZ.p) {
+           const QZ = null === WZ || void 0 === WZ ? void 0 : WZ[fZ],
+             aZ = ZZ[fZ];
+           QZ && QZ !== aZ ? DZ.current.setCosmetic(fZ, QZ) : !QZ && aZ && YZ.current[fZ] && DZ.current.setCosmetic(fZ, YZ.current[fZ])
+ ... (130 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L104-L139` → after: `L384-L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L384-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/272.js#L384-L480) · [Before (L104-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/272.js#L104-L139)

```diff
-       }
-       drawAlignmentPattern(tt, rt) {
-         for (let Bt = -2; Bt <= 2; Bt++)
-           for (let St = -2; St <= 2; St++) this.setFunctionModule(tt + St, rt + Bt, 1 !== Math.max(Math.abs(St), Math.abs(Bt)), kt.Alignment)
-       }
-       setFunctionModule(tt, rt, Bt) {
-         let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kt.Function;
-         this.modules[rt][tt] = Bt, this.types[rt][tt] = St
-       }
-       addEccAndInterleave(tt) {
-         const rt = this.version,
-           Bt = this.ecc;
-         if (tt.length !== Ft(rt, Bt)) throw new RangeError("Invalid argument");
-         const kt = Mt[Bt[0]][rt],
-           St = Ut[Bt[0]][rt],
-           Nt = Math.floor(yt(rt) / 8),
- ... (20 more removed lines; see GitHub link above)
+         }))
+       }
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var ZZ, fZ;
+         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
+       }
+       setCosmetic(ZZ, fZ) {
+         var QZ;
+         this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
+       }
+       setNametag(ZZ) {
+         var fZ;
+         null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
+ ... (81 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L141-L242` → after: `L482-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L482-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/272.js#L482-L546) · [Before (L141-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/272.js#L141-L242)

```diff
-         const dt = [];
-         for (let xt = 0; xt < Yt[0].length; xt++) Yt.forEach(((tt, rt) => {
-           (xt !== Lt - St || rt >= gt) && dt.push(tt[xt])
-         }));
-         return dt
-       }
-       drawCodewords(tt) {
-         if (tt.length !== Math.floor(yt(this.version) / 8)) throw new RangeError("Invalid argument");
-         let rt = 0;
-         for (let Bt = this.size - 1; Bt >= 1; Bt -= 2) {
-           6 === Bt && (Bt = 5);
-           for (let kt = 0; kt < this.size; kt++)
-             for (let St = 0; St < 2; St++) {
-               const Nt = Bt - St,
-                 gt = 0 === (Bt + 1 & 2) ? this.size - 1 - kt : kt;
-               !this.types[gt][Nt] && rt < 8 * tt.length && (this.modules[gt][Nt] = ft(tt[rt >>> 3], 7 - (7 & rt)), rt++)
- ... (86 more removed lines; see GitHub link above)
+         return this.host
+       }
+       openMob(ZZ) {
+         return new yZ(this.current().openMob(ZZ))
+       }
+       openPet(ZZ) {
+         return new yZ(this.current().openPet(ZZ))
+       }
+       openMobLineup(ZZ) {
+         return new yZ(this.current().openMobLineup(ZZ))
+       }
+       client() {
+         return this.current().client
+       }
+       openCharacter(ZZ, fZ) {
+         return new rZ(this.current().openCharacter(ZZ, fZ))
+ ... (49 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L245-L422` → after: `L549-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L549-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/272.js#L549-L551) · [Before (L245-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/272.js#L245-L422)

```diff
-       if (rt < 0 || rt > 31 || tt >>> rt !== 0) throw new RangeError("Value out of range");
-       for (let kt = rt - 1; kt >= 0; kt--) Bt.push(tt >>> kt & 1)
-     }
- 
-     function ft(tt, rt) {
-       return 0 !== (tt >>> rt & 1)
-     }
-     class Kt {
-       constructor(tt, rt, Bt) {
-         if (this.mode = tt, this.numChars = rt, this.bitData = Bt, rt < 0) throw new RangeError("Invalid argument");
-         this.bitData = Bt.slice()
-       }
-       getData() {
-         return this.bitData.slice()
-       }
-     }
- ... (162 more removed lines; see GitHub link above)
+       let [sZ, pZ] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ZZ, fZ], yZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ, rZ = Math.min(Number.isFinite(QZ) && QZ > 0 ? QZ : 1, GZ);
+       const NZ = Math.max(0, sZ, ZZ) * Math.max(0, pZ, fZ) * rZ * rZ;
+       return NZ > yZ && (rZ *= Math.sqrt(yZ / NZ)), [Math.max(1, Math.floor(Math.max(0, ZZ) * rZ)), Math.max(1, Math.floor(Math.max(0, fZ) * rZ))]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [272, 273];
+ export const ids = [273];
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L164` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/273.js#L4) · [Before (L4-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/273.js#L4-L164)

```diff
-   39236: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => Yt
-     });
-     var kt = Bt(5585),
-       St = Bt(1452),
-       Nt = Bt(5620),
-       gt = Bt(1902),
-       Lt = Bt(1338);
- 
-     function Yt(tt) {
-       let {
-         text: rt,
-         shareLabel: Bt
-       } = tt;
-       const {
- ... (145 more removed lines; see GitHub link above)
+   39488: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L315` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/273.js#L155) · [Before (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/273.js#L315)

```diff
-                 gt = 0 === (Bt + 1 & 2) ? this.size - 1 - kt : kt;
+                 pZ = 0 === (QZ + 1 & 2) ? this.size - 1 - aZ : aZ;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [274];
+ export const ids = [273, 274];
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L10933` → after: `L4-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/274.js#L4-L81) · [Before (L4-L10933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/274.js#L4-L10933)

```diff
-   39013: function(module, __unused_webpack_exports, __webpack_require__) {
-     var n;
-     this || self, n = function() {
-       return function() {
-         var __webpack_modules__ = {
-             4264: function(tt, rt, Bt) {
-               tt.exports = Bt(7588)
-             },
-             5036: function(tt, rt, Bt) {
-               Bt(1719), Bt(5677), Bt(6394), Bt(5334), Bt(6969), Bt(2021), Bt(8328), Bt(2129);
-               var kt = Bt(1287);
-               tt.exports = kt.Promise
-             },
-             2582: function(tt, rt, Bt) {
-               Bt(1646), Bt(6394), Bt(2004), Bt(462), Bt(8407), Bt(2429), Bt(1172), Bt(8288), Bt(1274), Bt(8201), Bt(6626), Bt(3211), Bt(9952), Bt(15), Bt(9831), Bt(7521), Bt(2972), Bt(6956), Bt(5222), Bt(2257);
-               var kt = Bt(1287);
- ... (10914 more removed lines; see GitHub link above)
+   39697: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => rZ
+     });
+     var aZ = QZ(5822),
+       sZ = QZ(1509),
+       GZ = QZ(5876),
+       pZ = QZ(1909),
+       yZ = QZ(1395);
+ 
+     function rZ(ZZ) {
+       let {
+         text: fZ,
+         shareLabel: QZ
+       } = ZZ;
+       const {
+ ... (62 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L10935-L10945` → after: `L83-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L83-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/274.js#L83-L211) · [Before (L10935-L10945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/274.js#L10935-L10945)

```diff
-           var QN = __nested_webpack_require_223763__(8270);
- 
-           function wN(tt, rt) {
-             var Bt = Object.keys(tt);
-             if (Object.getOwnPropertySymbols) {
-               var kt = Object.getOwnPropertySymbols(tt);
-               rt && (kt = kt.filter((function(rt) {
-                 return Object.getOwnPropertyDescriptor(tt, rt).enumerable
-               }))), Bt.push.apply(Bt, kt)
-             }
-             return Bt
+         }().then((ZZ => {
+           QZ && fZ((0, IZ.l)(window.location.href, ZZ, (0, gZ.j)()))
+         })), () => {
+           QZ = !1
+         }
+       }), [ZZ]), ZZ
+     }
+ 
+     function uZ(ZZ) {
+       let {
+         text: fZ
+       } = ZZ;
+       const {
+         data: QZ,
+         size: GZ
+       } = (0, aZ.useMemo)((() => (0, sZ.encode)(fZ, {
+ ... (113 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L10947-L10955` → after: `L213-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L213-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/274.js#L213-L291) · [Before (L10947-L10955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/274.js#L10947-L10955)

```diff
- 
-           function hN(tt) {
-             for (var rt = 1; rt < arguments.length; rt++) {
-               var Bt = null != arguments[rt] ? arguments[rt] : {};
-               rt % 2 ? wN(Object(Bt), !0).forEach((function(rt) {
-                 (0, QN.Z)(tt, rt, Bt[rt])
-               })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : wN(Object(Bt)).forEach((function(rt) {
-                 Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
-               }))
+         }
+         this.mask = aZ, this.applyMask(aZ), this.drawFormatBits(aZ)
+       }
+       size;
+       mask;
+       modules = [];
+       types = [];
+       getModule(ZZ, fZ) {
+         return ZZ >= 0 && ZZ < this.size && fZ >= 0 && fZ < this.size && this.modules[fZ][ZZ]
+       }
+       drawFunctionPatterns() {
+         for (let QZ = 0; QZ < this.size; QZ++) this.setFunctionModule(6, QZ, QZ % 2 === 0, aZ.Timing), this.setFunctionModule(QZ, 6, QZ % 2 === 0, aZ.Timing);
+         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
+         const ZZ = this.getAlignmentPatternPositions(),
+           fZ = ZZ.length;
+         for (let QZ = 0; QZ < fZ; QZ++)
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L10958-L11508` → after: `L294-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L294-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/274.js#L294-L316) · [Before (L10958-L11508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/274.js#L10958-L11508)

```diff
-           }
-           var ON = function(tt) {
-               if (!tt || 0 === tt.length) return {};
-               for (var rt = {}, Bt = tt.split(";"), kt = 0; kt < Bt.length; kt++) {
-                 var St = Bt[kt].indexOf("=");
-                 if (!(St < 0)) {
-                   var Nt = Bt[kt].substring(0, St).replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ""),
-                     gt = Bt[kt].substring(St + 1, Bt[kt].length);
-                   try {
-                     Nt = decodeURIComponent(Nt)
-                   } catch (tt) {}
-                   try {
-                     gt = decodeURIComponent(gt)
-                   } catch (tt) {}
-                   rt[Nt] = gt
-                 }
- ... (535 more removed lines; see GitHub link above)
+           }(sZ);
+         for (let IZ = 0, CZ = 0; IZ < aZ; IZ++) {
+           const fZ = ZZ.slice(CZ, CZ + yZ - sZ + (IZ < pZ ? 0 : 1));
+           CZ += fZ.length;
+           const QZ = EZ(fZ, NZ);
+           IZ < pZ && fZ.push(0), rZ.push(fZ.concat(QZ))
+         }
+         const gZ = [];
+         for (let IZ = 0; IZ < rZ[0].length; IZ++) rZ.forEach(((ZZ, fZ) => {
+           (IZ !== yZ - sZ || fZ >= pZ) && gZ.push(ZZ[IZ])
+         }));
+         return gZ
+       }
+       drawCodewords(ZZ) {
+         if (ZZ.length !== Math.floor(XZ(this.version) / 8)) throw new RangeError("Invalid argument");
+         let fZ = 0;
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L11510-L11892` → after: `L318-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L318-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/274.js#L318-L583) · [Before (L11510-L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/274.js#L11510-L11892)

```diff
-           }
- 
-           function JN(tt, Bt, kt) {
-             var St, Nt = this && this.__awaiter || function(tt, rt, Bt, kt) {
-                 return new(Bt || (Bt = Promise))((function(St, Nt) {
-                   function gt(tt) {
-                     try {
-                       Yt(kt.next(tt))
-                     } catch (tt) {
-                       Nt(tt)
-                     }
-                   }
- 
-                   function Lt(tt) {
-                     try {
-                       Yt(kt.throw(tt))
- ... (367 more removed lines; see GitHub link above)
+         }
+       }
+       applyMask(ZZ) {
+         if (ZZ < 0 || ZZ > 7) throw new RangeError("Mask value out of range");
+         for (let fZ = 0; fZ < this.size; fZ++)
+           for (let QZ = 0; QZ < this.size; QZ++) {
+             let aZ;
+             switch (ZZ) {
+               case 0:
+                 aZ = (QZ + fZ) % 2 === 0;
+                 break;
+               case 1:
+                 aZ = fZ % 2 === 0;
+                 break;
+               case 2:
+                 aZ = QZ % 3 === 0;
+ ... (250 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L124` → after: `L4-L1013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4-L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/275.js#L4-L1013) · [Before (L4-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/275.js#L4-L124)

```diff
-   42173: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       isMoreOptionsInFooter: () => et,
-       isOnboardingShort: () => Ht,
-       showOnboardingPopup: () => vt
-     });
-     var kt = Bt(69),
-       St = Bt(1313),
-       Nt = Bt.n(St),
-       gt = Bt(1452),
-       Lt = Bt(1564),
-       Yt = Bt(1781),
-       Dt = Bt(2915),
-       dt = Bt(1902),
-       xt = Bt(1577),
-       nt = Bt(1117),
- ... (105 more removed lines; see GitHub link above)
+   39494: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(ZZ, fZ, QZ) {
+               ZZ.exports = QZ(7588)
+             },
+             5036: function(ZZ, fZ, QZ) {
+               QZ(1719), QZ(5677), QZ(6394), QZ(5334), QZ(6969), QZ(2021), QZ(8328), QZ(2129);
+               var aZ = QZ(1287);
+               ZZ.exports = aZ.Promise
+             },
+             2582: function(ZZ, fZ, QZ) {
+               QZ(1646), QZ(6394), QZ(2004), QZ(462), QZ(8407), QZ(2429), QZ(1172), QZ(8288), QZ(1274), QZ(8201), QZ(6626), QZ(3211), QZ(9952), QZ(15), QZ(9831), QZ(7521), QZ(2972), QZ(6956), QZ(5222), QZ(2257);
+               var aZ = QZ(1287);
+ ... (994 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L127-L201` → after: `L10468-L10507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR10468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L10468-L10507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/275.js#L10468-L10507) · [Before (L127-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/275.js#L127-L201)

```diff
-             }, gt)
-           }))
-         })]
-       })
-     }
- 
-     function Ct(tt) {
-       let {
-         moreOptions: rt,
-         onToggleMoreOptions: Bt,
-         moreOptionsBelowPresets: St
-       } = tt;
-       const {
-         t: Lt
-       } = (0, gt.B)(), {
-         userContext: Yt,
- ... (59 more removed lines; see GitHub link above)
+             }
+           }
+ 
+           function yG(ZZ) {
+             var fZ, QZ, aZ, sZ, GZ = [NG, rG],
+               yZ = [];
+ 
+             function rZ(ZZ, fZ) {
+               return ZZ[0]._isExpand ? 1 : 0
+             }
+             return fZ = rZ(ZZ), QZ = yZ[fZ] = GZ[fZ](ZZ), {
+               c: function() {
+                 QZ.c(), aZ = (0, pZ.cSb)()
+               },
+               m: function(ZZ, QZ) {
+                 yZ[fZ].m(ZZ, QZ), (0, pZ.$Tr)(ZZ, aZ, QZ), sZ = !0
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L203-L225` → after: `L10509-L10524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR10509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L10509-L10524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/275.js#L10509-L10524) · [Before (L203-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/275.js#L203-L225)

```diff
-             }(ft, kt);
-             return (0, Ot.jsx)("button", {
-               type: "button",
-               className: Nt()("OnboardingPreset", {
-                 OnboardingPresetSelected: St
-               }),
-               "aria-label": Lt("homePage:onboardingPreset", {
-                 number: rt + 1
-               }),
-               "aria-pressed": St,
-               onClick: () => {
-                 (0, Ut.i)(`preset.${Bt}`);
-                 const {
-                   eyes: tt,
-                   skin: rt
-                 } = xt.current;
- ... (7 more removed lines; see GitHub link above)
+             };
+             return {
+               c: function() {
+                 for (var ZZ = 0; ZZ < sZ.length; ZZ += 1) sZ[ZZ].c();
+                 fZ = (0, pZ.cSb)()
+               },
+               m: function(ZZ, aZ) {
+                 for (var GZ = 0; GZ < sZ.length; GZ += 1) sZ[GZ].m(ZZ, aZ);
+                 (0, pZ.$Tr)(ZZ, fZ, aZ), QZ = !0
+               },
+               p: function(ZZ, QZ) {
+                 if (1 & QZ) {
+                   var GZ;
+                   for (aZ = ZZ[0].childNodes, GZ = 0; GZ < aZ.length; GZ += 1) {
+                     var rZ = ws(ZZ, aZ, GZ);
+                     sZ[GZ] ? (sZ[GZ].p(rZ, QZ), (0, pZ.Ui)(sZ[GZ], 1)) : (sZ[GZ] = gG(rZ), sZ[GZ].c(), (0, pZ.Ui)(sZ[GZ], 1), sZ[GZ].m(fZ.parentNode, fZ))
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L227` → after: `L10526-L10528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR10526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L10526-L10528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/275.js#L10526-L10528) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/275.js#L227)

```diff
-                 })
+                   for ((0, pZ.dvw)(), GZ = aZ.length; GZ < sZ.length; GZ += 1) yZ(GZ);
+                   (0, pZ.gbL)()
+                 }
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L229-L232` → after: `L10530-L10533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR10530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L10530-L10533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/275.js#L10530-L10533) · [Before (L229-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/275.js#L229-L232)

```diff
-               children: (0, Ot.jsx)("div", {
-                 className: "OnboardingPresetImage",
-                 style: {
-                   backgroundImage: `url(/textures/charSkins/previews/character_${Bt}_preview.png)`
+               i: function(ZZ) {
+                 if (!QZ) {
+                   for (var fZ = 0; fZ < aZ.length; fZ += 1)(0, pZ.Ui)(sZ[fZ]);
+                   QZ = !0
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L234-L259` → after: `L10535-L10746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR10535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L10535-L10746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/275.js#L10535-L10746) · [Before (L234-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/275.js#L234-L259)

```diff
-               })
-             }, Bt)
-           }))
-         }), St && (0, Ot.jsx)(Pt, {
-           open: rt,
-           onToggle: Bt
-         }), rt && (0, Ot.jsxs)("div", {
-           ref: ht,
-           id: jt,
-           className: "OnboardingMore",
-           children: [(0, Ot.jsx)("div", {
-             className: "OnboardingMorePreview",
-             children: (0, Ot.jsx)(Xt.c, {
-               cosmetics: ft
-             })
-           }), (0, Ot.jsxs)("div", {
- ... (10 more removed lines; see GitHub link above)
+               },
+               o: function(ZZ) {
+                 sZ = sZ.filter(Boolean);
+                 for (var fZ = 0; fZ < sZ.length; fZ += 1)(0, pZ.etI)(sZ[fZ]);
+                 QZ = !1
+               },
+               d: function(ZZ) {
+                 (0, pZ.RMB)(sZ, ZZ), ZZ && (0, pZ.ogt)(fZ)
+               }
+             }
+           }
+ 
+           function NG(ZZ) {
+             var fZ;
+             return {
+               c: function() {
+ ... (196 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L261-L267` → after: `L10748-L10791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR10748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L10748-L10791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/275.js#L10748-L10791) · [Before (L261-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/275.js#L261-L267)

```diff
-             }), (0, Ot.jsx)(st, {
-               label: Lt("homePage:onboardingSkinColour"),
-               colours: yt,
-               picked: null === ut || void 0 === ut ? void 0 : ut[1],
-               onPick: tt => {
-                 (0, Ut.i)("skin"), xt.current.skin = tt, Ct({
-                   skin: pt("skin", "0", tt)
+               return (0, GZ.Z)(fZ, ZZ), fZ
+             }(pZ.f_C),
+             nG = oG,
+             JG = function(ZZ) {
+               function fZ(fZ, QZ, aZ) {
+                 var sZ;
+                 return void 0 === aZ && (aZ = {}), (sZ = ZZ.call(this, fZ, QZ, nG, aZ) || this).isInited = !1, sZ.observer = void 0, sZ.nodeMap = void 0, sZ
+               }(0, GZ.Z)(fZ, ZZ);
+               var QZ = fZ.prototype;
+               return QZ.onShow = function() {
+                 this.isInited || this._init()
+               }, QZ.Zk = function() {
+                 ZZ.prototype.Zk.call(this), this.isInited && (this.observer.disconnect(), this.isInited = !1, this.nodeMap = void 0, Ys.set(void 0))
+               }, QZ.onAddTool = function(ZZ) {
+                 var fZ = this;
+                 ZZ([{
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L270-L435` → after: `L10975-L11011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR10975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L10975-L11011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/275.js#L10975-L11011) · [Before (L270-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/275.js#L270-L435)

```diff
-             })]
-           })]
-         })]
-       })
-     }
-     var Vt = Bt(831),
-       Tt = Bt(2900);
- 
-     function ut(tt) {
-       let {
-         disabled: rt,
-         loading: Bt,
-         onPress: kt,
-         held: St
-       } = tt;
-       const {
- ... (150 more removed lines; see GitHub link above)
+               return fZ
+             },
+             eG = function(ZZ, fZ, QZ) {
+               "undefined" != typeof document && void 0 !== document.cookie && (document.cookie = encodeURIComponent(ZZ) + "=" + encodeURIComponent(fZ) + function(ZZ) {
+                 void 0 === ZZ && (ZZ = {});
+                 var fZ = ZZ,
+                   QZ = fZ.path,
+                   aZ = fZ.domain,
+                   sZ = fZ.expires,
+                   GZ = fZ.secure,
+                   pZ = fZ.sameSite,
+                   yZ = ["none", "lax", "strict"].indexOf((pZ || "").toLowerCase()) > -1 ? pZ : null;
+                 return [null == QZ ? "" : ";path=" + QZ, null == aZ ? "" : ";domain=" + aZ, null == sZ ? "" : ";expires=" + sZ.toUTCString(), void 0 === GZ || !1 === GZ ? "" : ";secure", null === yZ ? "" : ";SameSite=" + yZ].join("")
+               }(QZ))
+             },
+             MG = function() {
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L437-L442` → after: `L11013-L11299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR11013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L11013-L11299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/275.js#L11013-L11299) · [Before (L437-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/275.js#L437-L442)

```diff
-                     Kt.current = "rolled", bt.current = {
-                       name: tt.name,
-                       outcome: "rolled"
-                     }, mt(tt.name)
-                   }))
-                 })()
+                     eG(ZZ, "", IZ)
+                   }
+               }, QZ.clear = function() {
+                 for (var ZZ = [].concat(this.keys), fZ = 0; fZ < ZZ.length; fZ++) this.removeItem(ZZ[fZ])
+               }, (0, ZZ.Z)(fZ, [{
+                 key: "length",
+                 get: function() {
+                   return this.keys.length
+                 }
+               }, {
+                 key: "keys",
+                 get: function() {
+                   var ZZ = LG(MG());
+                   return Object.keys(ZZ).sort()
+                 }
+               }]), fZ
+ ... (271 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L444-L791` → after: `L11301-L11892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR11301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L11301-L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/275.js#L11301-L11892) · [Before (L444-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/275.js#L444-L791)

```diff
-               children: (0, Ot.jsx)(ht.b, {
-                 name: "dice"
-               })
-             })]
-           }), "suffixed" === (null === xt || void 0 === xt ? void 0 : xt.kind) && (0, Ot.jsx)("div", {
-             className: "OnboardingNameNote",
-             children: rt("homePage:onboardingNameSuffixed", {
-               taken: xt.taken,
-               name: xt.name
-             })
-           }), null !== ot && (0, Ot.jsx)("div", {
-             className: "OnboardingNameNote OnboardingNameError",
-             children: ot
-           })]
-         }),
-         submit: () => {
- ... (332 more removed lines; see GitHub link above)
+               m: function(ZZ, QZ) {
+                 (0, pZ.$Tr)(ZZ, fZ, QZ)
+               },
+               p: pZ.ZTd,
+               d: function(ZZ) {
+                 ZZ && (0, pZ.ogt)(fZ)
+               }
+             }
+           }
+ 
+           function PG(ZZ) {
+             var fZ, QZ, aZ, sZ, GZ, yZ = ZZ[20] + "",
+               rZ = ZZ[5](ZZ[21]) + "";
+             return {
+               c: function() {
+                 fZ = (0, pZ.bGB)("div"), QZ = (0, pZ.fLW)(yZ), aZ = (0, pZ.DhX)(), sZ = (0, pZ.bGB)("div"), GZ = (0, pZ.fLW)(rZ), (0, pZ.Ljt)(fZ, "class", "vc-table-col"), (0, pZ.Ljt)(sZ, "class", "vc-table-col vc-table-col-2")
+ ... (576 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   54515: (tt, rt, Bt) => {
+   42631: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L6)

```diff
-       CharacterCustomisationUI: () => Xr
+       isMoreOptionsInFooter: () => TZ,
+       isOnboardingShort: () => RZ,
+       showOnboardingPopup: () => mZ
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L12` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L10-L11) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L8-L12)

```diff
-     var kt = Bt(69),
-       St = Bt(3871),
-       Nt = Bt(1366),
-       gt = Bt(1375),
-       Lt = Bt(1313),
+     var aZ = QZ(74),
+       sZ = QZ(1360),
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L14-L129` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L13-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L13-L32) · [Before (L14-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L14-L129)

```diff
-       Dt = Bt(799),
-       dt = Bt(455),
-       xt = Bt(446),
-       nt = Bt(471),
-       Ut = Bt(1452),
-       Mt = Bt(3240),
-       it = Bt(2018),
-       Wt = Bt(4772),
-       ft = Bt(7341),
-       Kt = Bt(5116),
-       Zt = Bt(2625),
-       Xt = Bt(1902),
-       Qt = Bt(4285),
-       wt = Bt(13),
-       ht = Bt(54522),
-       Ot = Bt(2016),
- ... (100 more removed lines; see GitHub link above)
+       pZ = QZ(1509),
+       yZ = QZ(1593),
+       rZ = QZ(1782),
+       NZ = QZ(2987),
+       gZ = QZ(1909),
+       IZ = QZ(1599),
+       CZ = QZ(1167),
+       KZ = QZ(7167),
+       vZ = QZ(2017),
+       uZ = QZ(167),
+       qZ = QZ(2010),
+       zZ = QZ(3348),
+       hZ = QZ(1428),
+       oZ = QZ(39508),
+       nZ = QZ(4500),
+       JZ = QZ(3040),
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L133-L134` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L36-L37) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L133-L134)

```diff
-         wornOutfit: rt,
-         onApply: Bt
+         open: fZ,
+         onToggle: QZ
```

#### 6. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L138-L222` → after: `L41-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L41-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L41-L51) · [Before (L138-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L138-L222)

```diff
-       } = (0, Ut.B)(), {
-         accountId: gt,
-         data: Lt
-       } = (0, pt.i)(ut, !1), {
-         userContext: Dt
-       } = (0, Nt.e)();
- 
-       function dt(tt) {
-         var Bt;
-         (0, ft.c)(null !== (Bt = ut.getState().data) && void 0 !== Bt ? Bt : [], rt, tt) ? Ct.m.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): ut.save(tt, rt)
-       }
-       return (0, kt.useEffect)((() => {
-         ut.ensureLoaded()
-       }), []), null === Lt || gt !== Dt.whamm ? null : (0, At.jsxs)("div", {
- ... (69 more removed lines; see GitHub link above)
+       } = (0, pZ.J)();
+       return (0, AZ.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": fZ,
+         "aria-controls": fZ ? WZ : void 0,
+         onClick: () => {
+           fZ || (0, KZ.p)("more"), QZ()
+         },
+         children: [aZ("homePage:onboardingMoreOptions"), (0, AZ.jsx)(bZ.d, {
+           name: fZ ? "caret-up" : "caret-down"
```

#### 7. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L226-L236` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L55-L58) · [Before (L226-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L226-L236)

```diff
-     var zt = Bt(155),
-       lt = Bt(1784),
-       ot = Bt(3180);
- 
-     function et() {
-       (0, ot.m)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
-     }
+     const LZ = Object.entries(vZ.e).filter((ZZ => {
+       let [, fZ] = ZZ;
+       return "default" === fZ.cosmeticPack
+     }));
```

#### 8. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L239-L272` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L61-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L61-L65) · [Before (L239-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L239-L272)

```diff
-       let {
-         UB: rt,
-         iB: Bt,
-         missingRanks: kt,
-         playerRanks: St,
-         canBuy: Nt,
-         closePopup: gt
-       } = tt;
-       const {
-         t: Lt
-       } = (0, Ut.B)(), Yt = (0, Qt.u)(Date.now()), Dt = xt.l.find((tt => St.includes(tt.rank))), nt = Lt((void 0 === Dt ? Yt : (0, Qt.q)(Dt.id)).nameKey), {
-         title: Mt,
-         subtitle: it,
-         textOpts: Wt,
-         soldRankUnlocks: ft
-       } = function(tt, rt, Bt, kt) {
- ... (18 more removed lines; see GitHub link above)
+       return qZ.e.default.colourGroups[ZZ].colours.map(((ZZ, fZ) => {
+         let {
+           rbg: QZ,
+           order: aZ
+         } = ZZ;
```

#### 9. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L274-L283` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L67-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L67-L69) · [Before (L274-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L274-L283)

```diff
-           title: "homePage:creatorCape",
-           subtitle: rt.some(dt.p) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: Nt,
-             subtitle: {
-               ...Nt,
-               tierRank: kt
-             }
-           },
-           soldRankUnlocks: !1
+           rbg: QZ,
+           order: aZ,
+           index: fZ
```

#### 10. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L285-L311` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L71) · [Before (L285-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L285-L311)

```diff
-       }(kt, St, Yt, nt), Kt = Nt && ft;
-       return (0, At.jsx)(lt.k, {
-         className: "RankLockedCosmeticPopup",
-         title: Mt,
-         subtitle: it,
-         textOpts: Wt,
-         confirm: Kt ? {
-           text: "general:getItNow",
-           onClick: () => {
-             gt(), et()
-           }
-         } : {
-           text: "general:ok",
-           onClick: gt
-         },
-         cancel: Kt ? {
- ... (11 more removed lines; see GitHub link above)
+       })).sort(((ZZ, fZ) => ZZ.order - fZ.order))
```

#### 11. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L313-L314` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L73-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L73-L74) · [Before (L313-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L313-L314)

```diff
-     var vt = Bt(39033),
-       It = Bt(4747);
+     const MZ = eZ("eyes"),
+       XZ = eZ("skin");
```

#### 12. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L335-L338` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L78-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L78-L80) · [Before (L335-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L335-L338)

```diff
-       const St = (0, Mt.j)(tt, rt);
-       if (void 0 === (null === St || void 0 === St ? void 0 : St.colourGroup)) return null;
-       const Nt = null === (kt = Ot.c[St.cosmeticPack].colourGroups) || void 0 === kt ? void 0 : kt[St.colourGroup];
-       return !0 !== (null === Nt || void 0 === Nt ? void 0 : Nt.showSwatchSelector) || Bt.has(Gt(tt, rt)) ? null : Nt
+       if (void 0 === fZ || "default" !== (null === (QZ = (0, zZ.i)(ZZ, fZ)) || void 0 === QZ ? void 0 : QZ.cosmeticPack)) return null;
+       const aZ = (0, zZ.e)(fZ);
+       return aZ && [aZ[0], Number(aZ[1])]
```

#### 13. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L341-L371` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L83-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L83-L84) · [Before (L341-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L341-L371)

```diff
-     function tr(tt, rt, Bt, kt) {
-       return !(0, It.x)(tt, rt, Bt) || kt && null !== (0, It.l)(tt, rt, Bt)
-     }
- 
-     function rr(tt, rt, Bt, kt) {
-       const St = Rt(tt, rt),
-         Nt = [],
-         gt = Object.keys(Mt.c[tt]).sort(((rt, Bt) => {
-           var kt, St, Nt, gt;
-           return (null !== (kt = null === (St = (0, Mt.j)(tt, rt)) || void 0 === St ? void 0 : St.clientIdx) && void 0 !== kt ? kt : 0) - (null !== (Nt = null === (gt = (0, Mt.j)(tt, Bt)) || void 0 === gt ? void 0 : gt.clientIdx) && void 0 !== Nt ? Nt : 0)
-         }));
-       for (const Yt of gt) {
-         var Lt;
-         if (!tr(tt, Yt, rt, Bt)) continue;
-         const gt = Et(tt, Yt, St),
-           Dt = (0, Mt.g)(Yt);
- ... (15 more removed lines; see GitHub link above)
+     function EZ(ZZ, fZ, QZ) {
+       return `${ZZ}_${fZ}_${QZ}`
```

#### 14. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L380-L385` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L89-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L89-L92) · [Before (L380-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L380-L385)

```diff
-         emotes: rt,
-         equippedEmoteIds: Bt,
-         ownedPacks: kt,
-         onUpdateLoadout: St,
-         onEmoteSelected: Nt,
-         onEquipPreviewSkin: gt
+         label: fZ,
+         colours: QZ,
+         picked: aZ,
+         onPick: sZ
```

#### 15. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L389-L402` → after: `L96-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L96-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L96-L101) · [Before (L389-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L389-L402)

```diff
-       } = (0, Ut.B)(), dt = new Set(Bt), xt = Bt.length >= Dt.l;
-       return (0, At.jsxs)(At.Fragment, {
-         children: [!1, (0, At.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, At.jsx)("span", {
-             className: "EmoteLoadoutSummaryText SmallTextBold",
-             children: Lt("emotes:equippedCount", {
-               count: Bt.length,
-               max: Dt.l
-             })
-           }), (0, At.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: Lt("emotes:loadoutHint")
-           })]
+       } = (0, pZ.J)();
+       return (0, AZ.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, AZ.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: fZ
```

#### 16. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L404-L406` → after: `L103-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L103-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L103-L106) · [Before (L404-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L404-L406)

```diff
-           className: "CharCustomisationSectionItems",
-           children: rt.map((tt => {
-             var rt, gt;
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": fZ,
+           children: QZ.map(((ZZ, fZ) => {
```

#### 17. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L408` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L108-L109) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L408)

```diff
-               iB: Dt
+               rbg: QZ,
+               index: pZ
```

#### 18. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L410-L417` → after: `L111-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L111-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L111-L122) · [Before (L410-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L410-L417)

```diff
-             const nt = Dt,
-               Ut = Bt.indexOf(nt),
-               Mt = -1 !== Ut,
-               it = (0, It.x)("emote", nt, kt),
-               Wt = it || !Mt && xt;
-             return (0, At.jsxs)("div", {
-               className: Yt()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
-                 SelectedCharCustomPartWrapper: Mt
+             return (0, AZ.jsx)("button", {
+               type: "button",
+               className: GZ()("OnboardingSwatch", {
+                 OnboardingSwatchSelected: pZ === aZ
+               }),
+               style: {
+                 backgroundColor: `rgb(${QZ.join(",")})`
+               },
+               role: "radio",
+               "aria-checked": pZ === aZ,
+               "aria-label": yZ("homePage:onboardingColour", {
+                 number: fZ + 1
```

#### 19. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L421-L464` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L126) · [Before (L421-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L421-L464)

```diff
-               },
-               children: [(0, At.jsxs)("div", {
-                 className: "CharCustomPart EmoteCustomPart",
-                 children: [(0, At.jsx)("div", {
-                   className: "EmoteCustomPartIcon",
-                   style: {
-                     backgroundImage: `url(${(0,Sr.f)("emote",nt)})`
-                   },
-                   "aria-hidden": !0
-                 }), (0, At.jsx)("span", {
-                   className: "EmoteCustomPartLabel SmallTextBold",
-                   children: null !== (rt = null === (gt = (0, kr.m)(nt)) || void 0 === gt ? void 0 : gt.displayName) && void 0 !== rt ? rt : nt
-                 })]
-               }), (0, At.jsxs)("div", {
-                 className: "EmoteCustomPartToggleContainer",
-                 children: [Mt && (0, At.jsx)("span", {
- ... (28 more removed lines; see GitHub link above)
+               }
```

#### 20. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L475-L478` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L135-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L135-L137) · [Before (L475-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L475-L478)

```diff
-         UB: Bt,
-         iB: kt,
-         colourGroup: St,
-         onPickColour: Nt
+         moreOptions: fZ,
+         onToggleMoreOptions: QZ,
+         moreOptionsBelowPresets: sZ
```

#### 21. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L480-L499` → after: `L139-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L139-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L139-L203) · [Before (L480-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L480-L499)

```diff
-       const gt = null === (rt = (0, Mt.g)(kt)) || void 0 === rt ? void 0 : rt[1].toString(),
-         Lt = St.colours.map(((tt, rt) => ({
-           colour: tt,
-           index: rt
-         }))).sort(((tt, rt) => tt.colour.order - rt.colour.order));
-       return (0, At.jsxs)(Lr.d, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "CharCustomisationPiecePanel",
-         children: [(0, At.jsx)(bt.b, {
-           className: "CharCustomisationPiecePanelIcon",
-           name: nt.K[Bt]
-         }), (0, At.jsx)("div", {
-           className: "CharCustomisationPiecePanelColours",
-           children: Lt.map((tt => {
- ... (4 more removed lines; see GitHub link above)
+       const {
+         t: yZ
+       } = (0, pZ.J)(), {
+         userContext: rZ,
+         isUserContextUpdating: NZ
+       } = (0, cZ.d)(), [, gZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0), IZ = (0, aZ.useRef)({}), CZ = (0, aZ.useRef)(null), vZ = (0, aZ.useRef)({}), qZ = (0, JZ.b)(), zZ = {
+         ...rZ.getPlayerCosmetics(),
+         ...CZ.current
+       }, bZ = (0, aZ.useRef)(null);
+       (0, aZ.useEffect)((() => {
+         var ZZ;
+         fZ && (null === (ZZ = bZ.current) || void 0 === ZZ || ZZ.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [fZ]);
+       const eZ = (ZZ, fZ) => {
+ ... (49 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L502-L505` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L206-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L206-L207) · [Before (L502-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L502-L505)

```diff
-               "data-pad-focusable": !0,
-               "aria-label": `${Bt+1}`,
-               className: Yt()("CosmeticColorOption", {
-                 CosmeticColorOptionSelected: gt === Bt.toString()
+               className: GZ()("OnboardingPreset", {
+                 OnboardingPresetSelected: sZ
```

#### 23. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L507-L509` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L209-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L209-L212) · [Before (L507-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L507-L509)

```diff
-               style: {
-                 backgroundColor: `rgb(${rt.rbg.join(",")})`
-               },
+               "aria-label": yZ("homePage:onboardingPreset", {
+                 number: fZ + 1
+               }),
+               "aria-pressed": sZ,
```

#### 24. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L511-L513` → after: `L214-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L214-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L214-L235) · [Before (L511-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L511-L513)

```diff
-                 Nt(Bt)
-               }
-             }, rt.rbg.join())
+                 (0, KZ.p)(`preset.${QZ}`);
+                 const {
+                   eyes: ZZ,
+                   skin: fZ
+                 } = IZ.current;
+                 iZ({
+                   ...aZ,
+                   ...void 0 !== ZZ && {
+                     eyes: EZ("eyes", dZ("eyes", aZ.eyes)[0], ZZ)
+                   },
+                   ...void 0 !== fZ && {
+                     skin: EZ("skin", "0", fZ)
+                   }
+                 })
+               },
+               children: (0, AZ.jsx)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L518-L519` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L275-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L275-L276) · [Before (L518-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L518-L519)

```diff
-     var Dr = Bt(45338),
-       dr = Bt(6920);
+     var HZ = QZ(806),
+       PZ = QZ(2966);
```

#### 26. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L523` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L280-L283) · [Before (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L523)

```diff
-         name: rt
+         disabled: fZ,
+         loading: QZ,
+         onPress: aZ,
+         held: sZ
```

#### 27. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L527-L541` → after: `L287-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L287-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L287-L304) · [Before (L527-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L527-L541)

```diff
-       } = (0, Ut.B)(), {
-         clientEscMenuOptions: kt
-       } = (0, wt.j)(["clientEscMenuOptions"]), St = kt.ownCosmeticsInFirstPerson;
-       return (0, At.jsxs)("label", {
-         className: "CharCustomisationFirstPersonToggle",
-         children: [Bt("general:showInFirstPerson"), (0, At.jsx)(dr.e, {
-           checked: (0, Dr.d)(St, rt),
-           onChange: tt => {
-             wt.e.setClientEscMenuOptions({
-               ownCosmeticsInFirstPerson: {
-                 ...St,
-                 [rt]: tt.target.checked
-               }
-             })
-           }
+       } = (0, pZ.J)();
+       return (0, AZ.jsxs)("div", {
+         className: GZ()("OnboardingSignIn", {
+           OnboardingSignInHeld: sZ
+         }),
+         "aria-hidden": sZ || void 0,
+         children: [(0, AZ.jsx)(bZ.d, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, AZ.jsx)("div", {
+           className: "OnboardingSignInText",
+           children: yZ("appPrompts:signInTitleOptional")
+         }), (0, AZ.jsx)(gZ.d, {
+           className: "OnboardingSignInButton",
+           disabled: fZ || sZ,
+           loading: QZ,
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L545-L565` → after: `L308-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L308-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L308-L312) · [Before (L545-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L545-L565)

```diff
-     var nr = Bt(5045),
-       Ur = Bt(3929);
-     const Mr = {
-       skin: "homePage:getTriedOnSkin",
-       hat: "homePage:getTriedOnHat",
-       head: "homePage:getTriedOnHead",
-       eyebrows: "homePage:getTriedOnEyebrows",
-       eyes: "homePage:getTriedOnEyes",
-       back: "homePage:getTriedOnBack",
-       body: "homePage:getTriedOnBody",
-       legs: "homePage:getTriedOnLegs",
-       shoes: "homePage:getTriedOnShoes",
-       cape: "homePage:getTriedOnCape",
-       nameColour: "homePage:getTriedOnNameColour",
-       profileEffect: "homePage:getTriedOnProfileEffect",
-       emote: "homePage:getTriedOnEmote",
- ... (5 more removed lines; see GitHub link above)
+     var kZ = QZ(1573),
+       VZ = QZ(20),
+       DZ = QZ(39506),
+       YZ = QZ(1923),
+       OZ = QZ(2253);
```

#### 29. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L576-L580` → after: `L317-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L317-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L317-L345) · [Before (L576-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L576-L580)

```diff
-       } = (0, Ut.B)();
-       return (0, At.jsxs)(Xt.O, {
-         className: "CharCustomisationGet",
-         onClick: () => {
-           (0, nr.f)(Bt, "triedOnGet")
+       } = (0, pZ.J)(), {
+         userContext: QZ,
+         isUserContextUpdating: sZ
+       } = (0, cZ.d)(), GZ = sZ ? null : QZ.getPlayerName(), yZ = (0, aZ.useRef)(null), [rZ, NZ] = (0, aZ.useState)((() => null === GZ ? (0, kZ.i)() : null)), [IZ, CZ] = (0, aZ.useState)(null), [vZ, uZ] = (0, aZ.useState)(!1), [qZ, zZ] = (0, aZ.useState)(!1), hZ = (0, aZ.useRef)(" … [truncated]
+         yZ.current && (yZ.current.value = ZZ), NZ(ZZ)
+       }, XZ = (0, aZ.useRef)(!1);
+       (0, aZ.useEffect)((() => {
+         var ZZ, fZ;
+         !qZ && XZ.current && (XZ.current = !1, null === (ZZ = yZ.current) || void 0 === ZZ || ZZ.focus(), null === (fZ = yZ.current) || void 0 === fZ || fZ.select())
+       }), [qZ]);
+       const dZ = (0, aZ.useRef)(null);
+       (0, aZ.useEffect)((() => {
+         var ZZ;
+         null !== IZ && (null === (ZZ = dZ.current) || void 0 === ZZ || ZZ.scrollIntoView({
+           block: "nearest"
+         }))
+ ... (13 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L582-L587` → after: `L347-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L347-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L347-L471) · [Before (L582-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L582-L587)

```diff
-         children: [(0, At.jsx)(bt.b, {
-           name: "store"
-         }), "characters" === rt ? kt("homePage:getPack", {
-           name: (0, Ur.h)(Bt)
-         }) : kt(Mr[rt])]
-       })
+         iZ = (ZZ, fZ) => {
+           var QZ, aZ;
+           if (SZ.current === ZZ) return hZ.current = null !== (QZ = null === (aZ = eZ.current) || void 0 === aZ ? void 0 : aZ.outcome) && void 0 !== QZ ? QZ : "ZC", void tZ();
+           SZ.current = ZZ, CZ(fZ)
+         },
+         HZ = ZZ => "refused" === ZZ.outcome ? ZZ.message : fZ((0, DZ.c)(ZZ.failure)),
+         PZ = ZZ => !(ZZ.length >= kZ.m) && (CZ({
+           kind: "error",
+           message: fZ("homePage:changeNameMinLengthError", {
+             length: kZ.m
+           })
+         }), !0),
+         UZ = ZZ => {
+           var aZ, sZ, pZ;
+           ZZ.toLowerCase() !== (null === (aZ = null !== (sZ = null === (pZ = eZ.current) || void 0 === pZ ? void 0 : pZ.name) && void 0 !== sZ ? sZ : GZ) || void 0 === aZ ? void 0 : aZ.toLowerCase()) ? PZ(ZZ) || EZ((0, DZ.b)(QZ, ZZ), (QZ => {
+             "taken" !== QZ.outcome ? "refused" !== QZ.outcome && "failed" !== QZ.outcome ? QZ.name !== ZZ ? (hZ.current = "suffixed", eZ.current = {
+ ... (109 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L592-L598` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L475) · [Before (L592-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L592-L598)

```diff
-       let {
-         locked: rt,
-         children: Bt
-       } = tt;
-       return rt ? (0, At.jsx)(Kr, {
-         children: Bt
-       }) : Bt
+       return ZZ < 500
```

#### 32. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L602-L613` → after: `L479-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L479-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L479-L495) · [Before (L602-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L602-L613)

```diff
-       var rt;
-       let {
-         children: Bt
-       } = tt;
-       const {
-         t: kt
-       } = (0, Ut.B)(), {
-         userContext: St
-       } = (0, Nt.e)(), gt = null !== (rt = St.dailyDrop) && void 0 !== rt && rt.hidden ? kt("dailyDrop:lockedFromHidden") : kt("dailyDrop:lockedFrom");
-       return (0, At.jsx)(Nr.h, {
-         tooltipInner: (0, At.jsx)(At.Fragment, {
-           children: gt
+       return ZZ < 320
+     }
+ 
+     function mZ() {
+       const ZZ = {
+           finished: !1,
+           signIn: !1
+         },
+         fZ = {
+           press: null
+         };
+       return rZ.NotificationProvider.showCustomPopup({
+         body: QZ => (0, AZ.jsx)(lZ, {
+           onFinish: fZ => {
+             ZZ.finished || ((0, KZ.l)(), fZ && (0, KZ.A)(), ZZ.finished = !0, ZZ.signIn = fZ, QZ())
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L615` → after: `L497-L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L497-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L497-L507) · [Before (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L615)

```diff
-         children: Bt
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         aboveTouchKeyboard: !0,
+         dismiss: () => {
+           var ZZ;
+           null === (ZZ = fZ.press) || void 0 === ZZ || ZZ.call(fZ)
+         },
+         onClose: () => {
+           ZZ.finished || (0, KZ.i)(), ZZ.signIn && (0, NZ.e)()
+         }
```

#### 34. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L618-L620` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L510-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L510-L511) · [Before (L618-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L618-L620)

```diff
-     var Zr = Bt(39334);
-     const Xr = (0, kt.memo)((function(tt) {
-       var rt, Bt, Lt, pt, st, Ct;
+ 
+     function lZ(ZZ) {
```

#### 35. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L622-L624` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L513-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L513-L514) · [Before (L622-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L622-L624)

```diff
-         sections: Vt,
-         jump: Tt,
-         onSectionShown: ut
+         onFinish: fZ,
+         doneRef: QZ
```

#### 36. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L628-L977` → after: `L518-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L518-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L518-L540) · [Before (L628-L977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L628-L977)

```diff
-       } = (0, Ut.B)(), {
-         userContext: ot,
-         isUserContextUpdating: tr
-       } = (0, Nt.e)(), kr = (0, St.e)(), {
-         gameState: Sr
-       } = (0, wt.j)(["gameState"]), Nr = (0, Zr.g)(ot), [Lr, dr] = (0, kt.useState)(null !== (rt = null === Nr || void 0 === Nr ? void 0 : Nr.triedOn) && void 0 !== rt ? rt : {}), [nr, Ur] = (0, kt.useState)(null !== (Bt = null === Nr || void 0 === Nr ? void 0 : Nr.colourIdx) &&  … [truncated]
-         previewEmote: Xr,
-         triggerEmote: Qr
-       } = (0, Kt.h)(), wr = (0, kt.useRef)(Dt.s.reduce(((tt, rt) => (tt[rt] = (0, Wt.d)(rt), tt)), {})), hr = (0, kt.useRef)(!1), Or = (0, kt.useRef)(null), {
-         listRef: jr,
-         listProps: Pr,
-         isSectionDrawn: cr,
-         sectionRef: br,
-         scrollTop: mr
-       } = function(tt, rt, Bt) {
-         let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
- ... (334 more removed lines; see GitHub link above)
+       } = (0, pZ.J)(), [rZ, NZ] = (0, aZ.useState)(!1), vZ = (0, aZ.useRef)(!1), uZ = FZ((() => {
+         fZ(vZ.current)
+       })), qZ = ZZ => {
+         vZ.current = ZZ, NZ(ZZ), uZ.submit()
+       };
+       (0, aZ.useEffect)((() => {
+         !uZ.busy && rZ && NZ(!1)
+       }), [uZ.busy, rZ]);
+       const zZ = uZ.busy ? rZ ? "signIn" : "done" : null,
+         hZ = ZZ => ({
+           loading: zZ === ZZ,
+           disabled: !uZ.ready || null !== zZ && zZ !== ZZ
+         }),
+         oZ = uZ.ready && !uZ.busy ? () => {
+           qZ(!1)
+         } : null,
+ ... (7 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L979-L1014` → after: `L542-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L542-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L542-L593) · [Before (L979-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L979-L1014)

```diff
-           }), vr.map((tt => {
-             let [rt, {
-               cosmetics: Bt
-             }] = tt;
-             return (0, It.J)(Bt, ur) && (0, At.jsx)("div", {
-               className: "CharCustomisationSectionItems",
-               children: (0, It.d)(Bt).map((tt => {
-                 let [rt, Bt] = tt;
-                 return kB(rt, Bt)
-               }))
-             }, rt)
-           }))]
-         })
-       }
- 
-       function NB(tt) {
- ... (20 more removed lines; see GitHub link above)
+           }), [ZZ, sZ]);
+           const {
+             userContext: GZ,
+             isUserContextUpdating: pZ
+           } = (0, cZ.d)(), [yZ, rZ] = (0, aZ.useState)(!pZ);
+           (0, aZ.useEffect)((() => {
+             pZ || rZ(!0)
+           }), [pZ]);
+           const NZ = yZ && GZ.isLoggedIn(),
+             gZ = ZZ && !0 === fZ && yZ && !NZ,
+             IZ = ZZ && !1 !== fZ && !NZ && (null === fZ || !yZ),
+             CZ = (0, aZ.useRef)(!1);
+           return (0, aZ.useEffect)((() => {
+             gZ && !CZ.current && (CZ.current = !0, (0, KZ.w)())
+           }), [gZ]), gZ ? "shown" : IZ ? "held" : null
+         }();
+ ... (36 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1016-L1021` → after: `L595-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L595-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L595-L611) · [Before (L1016-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1016-L1021)

```diff
-             onEmoteSelected: tt => {
-               Qr(tt), Kr({
-                 kind: "piece",
-                 UB: "emote",
-                 iB: tt
-               })
+             held: "held" === nZ
+           }), (0, AZ.jsx)(iZ, {
+             moreOptions: bZ,
+             onToggleMoreOptions: XZ,
+             moreOptionsBelowPresets: !MZ
+           })]
+         }), (0, AZ.jsxs)("div", {
+           className: "OnboardingFooter",
+           children: [MZ && (0, AZ.jsx)(SZ, {
+             open: bZ,
+             onToggle: XZ
+           }), (0, AZ.jsx)(gZ.k, {
+             className: "OnboardingPrimaryButton",
+             padDefaultFocus: !0,
+             ...hZ("done"),
+             onClick: () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1023-L1110` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L613) · [Before (L1023-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1023-L1110)

```diff
-             onEquipPreviewSkin: () => {
-               ! function(tt, rt) {
-                 for (const Bt of Dt.s)(0, it.f)(Bt) && tt(Bt, "skin" === Bt ? "skin_preview" : `${Bt}_none`, !1);
-                 rt()
-               }(Cr, kr)
-             }
-           }), "characters" !== tt && "emote" !== tt && (rt = tt, (0, At.jsxs)(At.Fragment, {
-             children: [!1, (0, At.jsx)("div", {
-               className: Yt()("CharCustomisationSectionItems", {
-                 CharCustomisationSectionItemsWide: "profileEffect" === rt
-               }),
-               children: zr.get(rt).map((tt => {
-                 let {
-                   iB: Bt,
-                   hasColours: kt
-                 } = tt;
- ... (72 more removed lines; see GitHub link above)
+             children: sZ("homePage:onboardingDone")
```

#### 40. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1112` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L615) · [Before (L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1112)

```diff
-         })
+         })]
```

#### 41. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1114` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L617) · [Before (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1114)

```diff
-     }))
+     }
```

#### 42. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1116` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L619) · [Before (L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1116)

```diff
-   39033: (tt, rt, Bt) => {
+   39508: (ZZ, fZ, QZ) => {
```

#### 43. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1119` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L622) · [Before (L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1119)

```diff
-       h: () => gt
+       i: () => pZ
```

#### 44. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1121-L1122` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L624-L625) · [Before (L1121-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1121-L1122)

```diff
-     var kt = Bt(2571),
-       St = Bt(1960);
+     var aZ = QZ(2637),
+       sZ = QZ(1957);
```

#### 45. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1145-L1146` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L648-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L648-L649) · [Before (L1145-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1145-L1146)

```diff
-             UB: rt,
-             iB: Bt
+             JZ: fZ,
+             cZ: QZ
```

#### 46. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1152` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L655) · [Before (L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1152)

```diff
-             UB: St
+             JZ: sZ
```

#### 47. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1157` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L660) · [Before (L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1157)

```diff
-                 UB: kt
+                 JZ: aZ
```

#### 48. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1163` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L666) · [Before (L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1163)

```diff
-         const gt = St.e.updateCosmetics(tt, rt).then((() => (kt(!0), !0)), (tt => (console.error("Failed to update cosmetics", tt), kt(!1), !1))),
+         const pZ = sZ.c.updateCosmetics(ZZ, fZ).then((() => (aZ(!0), !0)), (ZZ => (console.error("Failed to update cosmetics", ZZ), aZ(!1), !1))),
```

#### 49. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1200-L1201` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L703-L704) · [Before (L1200-L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1200-L1201)

```diff
-           UB: Bt,
-           iB: St
+           JZ: QZ,
+           cZ: sZ
```

#### 50. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1205` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L708) · [Before (L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1205)

```diff
-   39334: (tt, rt, Bt) => {
+   39506: (ZZ, fZ, QZ) => {
```

#### 51. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1207-L1209` → after: `L710-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L710-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L710-L713) · [Before (L1207-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1207-L1209)

```diff
-       d: () => xt,
-       g: () => it,
-       k: () => Wt
+       b: () => hZ,
+       c: () => NZ,
+       e: () => uZ,
+       f: () => vZ
```

#### 52. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1211-L1222` → after: `L715-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L715-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L715-L725) · [Before (L1211-L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1211-L1222)

```diff
-     var kt = Bt(69),
-       St = Bt(471),
-       Nt = Bt(13),
-       gt = Bt(1326),
-       Lt = Bt(4747),
-       Yt = Bt(4752),
-       Dt = Bt(19);
-     let dt = null;
- 
-     function xt() {
-       dt = null
-     }
+     var aZ = QZ(459),
+       sZ = QZ(1573),
+       GZ = QZ(1514),
+       pZ = QZ(1428),
+       yZ = QZ(2325);
+     const rZ = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
```

#### 53. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1225-L1240` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L728) · [Before (L1225-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1225-L1240)

```diff
-       const rt = tt.getOwnedCosmeticPacks(),
-         Bt = (0, Yt.c)(tt.dailyDrop, rt);
-       return (tt, kt) => (0, Lt.x)(tt, kt, rt) || (0, Yt.g)(Bt, tt, kt)
-     }
- 
-     function Ut(tt, rt) {
-       const Bt = {};
-       for (const kt of Object.keys(tt)) {
-         const St = tt[kt];
-         void 0 !== St && rt(kt, St) && (Bt[kt] = St)
-       }
-       return Bt
-     }
- 
-     function Mt(tt, rt) {
-       return null === dt || (0, gt.D)(tt) !== St.j.CUSTOMISATION || dt.account !== rt ? null : dt
+       return rZ[ZZ]
```

#### 54. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1244-L1272` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L732) · [Before (L1244-L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1244-L1272)

```diff
-       (0, kt.useEffect)((() => {
-         xt()
-       }), []);
-       const [rt] = (0, kt.useState)((() => {
-         const rt = Mt(Nt.e.get("menuStack"), tt.whamm);
-         if (null === rt) return null;
-         const Bt = function(tt, rt, Bt, kt, St) {
-           const Nt = {},
-             gt = {};
-           let Lt = !1,
-             Yt = !1;
-           for (const dt of Object.keys(tt)) {
-             const Dt = tt[dt];
-             if (void 0 === Dt || Bt[dt] !== kt[dt]) continue;
-             const xt = St(dt, Dt);
-             rt[dt] !== Dt || xt ? (Nt[dt] = Dt, gt[dt] = xt, Lt ||= xt) : Yt = !0
- ... (13 more removed lines; see GitHub link above)
+       return (0, yZ.d)(ZZ) ? "outdated" : ZZ instanceof aZ.e ? 429 === ZZ.httpCode ? "busy" : "server" : "offline"
```

#### 55. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1276-L1301` → after: `L736-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L736-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L736-L741) · [Before (L1276-L1301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1276-L1301)

```diff
-       const Lt = (0, kt.useRef)({
-         userContext: tt,
-         state: rt,
-         scrollTop: Bt
-       });
-       Lt.current = {
-         userContext: tt,
-         state: rt,
-         scrollTop: Bt
-       }, (0, kt.useEffect)((() => () => {
-         const tt = Lt.current;
-         ! function(tt, rt) {
-           const Bt = (0, gt.j)(tt, St.j.CUSTOMISATION) && (0, gt.D)(tt) !== St.j.CUSTOMISATION;
-           dt = Bt ? rt : null
-         }(Nt.e.get("menuStack"), function(tt, rt, Bt, kt) {
-           return {
- ... (10 more removed lines; see GitHub link above)
+       return (0, pZ.postJsonWithMetricsCookiesAndJsonResponse)(`${GZ.clientSideServerUrls.indexUrl}${fZ}`, QZ, {
+         retries: 3
+       }, ZZ.getMetricsCookies()).catch((ZZ => (console.error("Bad response from the server when trying to change name:", fZ, ZZ), {
+         outcome: "failed",
+         failure: gZ(ZZ)
+       })))
```

#### 56. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1322-L1323` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L745) · [Before (L1322-L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1322-L1323)

```diff
-       var rt;
-       return null !== (rt = (0, kt.c)(Nt, tt)) && void 0 !== rt ? rt : null
+       return "outcome" in ZZ && "failed" === ZZ.outcome
```

#### 57. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1327-L1328` → after: `L749-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L749-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L749-L752) · [Before (L1327-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1327-L1328)

```diff
-       var rt;
-       return null !== (rt = (0, kt.c)(gt, tt)) && void 0 !== rt ? rt : null
+       return console.error("Error when trying to get with new name from DB", ZZ), {
+         outcome: "refused",
+         message: ZZ
+       }
```

#### 58. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1330-L1333` → after: `L754-L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L754-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L754-L759) · [Before (L1330-L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1330-L1333)

```diff
- 
-     function Dt(tt, rt) {
-       const Bt = tt[rt];
-       return void 0 === Bt || null === ("pet" === rt ? Lt(Bt) : Yt(Bt)) ? null : Bt
+     async function vZ(ZZ) {
+       const fZ = await IZ(ZZ, "/index/name/random", {});
+       return CZ(fZ) ? fZ : "err" in fZ ? KZ(fZ.err) : (ZZ.setPlayerName(fZ.name), {
+         outcome: "changed",
+         name: fZ.name
+       })
```

#### 59. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1335-L1345` → after: `L761-L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L761-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L761-L770) · [Before (L1335-L1345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1335-L1345)

```diff
-   },
-   45338: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => Nt,
-       d: () => gt
-     });
-     var kt = Bt(147),
-       St = Bt(39409);
- 
-     function Nt(tt, rt) {
-       return "pet" === tt || "aura" === tt ? (0, St.e)(rt, tt) : null
+     async function uZ(ZZ, fZ) {
+       const QZ = await IZ(ZZ, "/index/name/update", {
+         name: fZ
+       });
+       return CZ(QZ) ? QZ : "err" in QZ ? KZ(QZ.err) : QZ.nameExists ? {
+         outcome: "taken"
+       } : (ZZ.setPlayerName(fZ), {
+         outcome: "changed",
+         name: fZ
+       })
```

#### 60. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1349-L1350` → after: `L774-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L774-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/276.js#L774-L790) · [Before (L1349-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/276.js#L1349-L1350)

```diff
-       var Bt, Nt, gt;
-       return null !== (Bt = null !== (Nt = (0, kt.c)(tt, rt)) && void 0 !== Nt ? Nt : null === (gt = (0, St.g)(rt)) || void 0 === gt ? void 0 : gt.ownInFirstPerson) && void 0 !== Bt && Bt
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const aZ = 1 === fZ ? 1 : 10 ** (fZ - 1),
+         GZ = String(aZ + Math.floor(QZ() * (10 ** fZ - aZ)));
+       return `${ZZ.slice(0,sZ.k-fZ)}${GZ}`
+     }
+     const zZ = [1, 2, 3, 4];
+     async function hZ(ZZ, fZ) {
+       const QZ = await uZ(ZZ, fZ);
+       if ("taken" !== QZ.outcome) return QZ;
+       for (const aZ of zZ) {
+         const QZ = qZ(fZ, aZ),
+           sZ = await uZ(ZZ, QZ);
+         if ("taken" !== sZ.outcome) return sZ
+       }
+       return {
+         outcome: "taken"
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L4-L8)

```diff
-   39508: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => Xt,
-       i: () => Qt,
-       m: () => Zt
+   55017: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       CharacterCustomisationUI: () => of
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L10` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L8-L12) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L10)

```diff
-     var kt = Bt(1313),
+     var aZ = QZ(74),
+       sZ = QZ(4008),
+       GZ = QZ(1422),
+       pZ = QZ(1428),
+       yZ = QZ(1360),
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L12-L30` → after: `L14-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L14-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L14-L59) · [Before (L12-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L12-L30)

```diff
-       Nt = Bt(2020),
-       gt = Bt(446),
-       Lt = Bt(4292),
-       Yt = Bt(1452),
-       Dt = Bt(2662),
-       dt = Bt(1902),
-       xt = Bt(2779),
-       nt = Bt(3180),
-       Ut = Bt(3256),
-       Mt = Bt(4860),
-       it = Bt(3873),
-       Wt = Bt(5051),
-       ft = Bt(5531),
-       Kt = Bt(1338);
- 
-     function Zt(tt, rt) {
- ... (3 more removed lines; see GitHub link above)
+       NZ = QZ(764),
+       gZ = QZ(450),
+       IZ = QZ(437),
+       CZ = QZ(481),
+       KZ = QZ(1509),
+       vZ = QZ(3348),
+       uZ = QZ(2017),
+       qZ = QZ(4940),
+       zZ = QZ(7618),
+       hZ = QZ(5367),
+       oZ = QZ(2696),
+       nZ = QZ(1909),
+       JZ = QZ(4438),
+       cZ = QZ(20),
+       bZ = QZ(55023),
+       AZ = QZ(2010),
+ ... (30 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L35-L37` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L133-L134) · [Before (L35-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L35-L37)

```diff
-         waitingCount: rt,
-         hasHyperRank: Bt,
-         accruing: kt
+         wornOutfit: fZ,
+         onApply: QZ
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L41-L94` → after: `L138-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L138-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L138-L219) · [Before (L41-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L41-L94)

```diff
-       } = (0, Yt.B)(), nt = Zt(Bt, kt), it = kt && (0, Nt.g)(gt.c.id, Date.now()), Wt = (0, ft.e)(nt && it);
-       if (!nt) return null;
-       const Xt = () => {
-           (0, Mt.b)({
-             productId: Lt.g.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
-         },
-         wt = St()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: Wt
-         });
-       return Bt ? (0, Kt.jsxs)("div", {
-         className: wt,
-         children: [(0, Kt.jsxs)(dt.q, {
-           className: "SeasonPassHyperUpsellButton",
- ... (38 more removed lines; see GitHub link above)
+       } = (0, KZ.J)(), {
+         accountId: pZ,
+         data: yZ
+       } = (0, EZ.i)(UZ, !1), {
+         userContext: NZ
+       } = (0, GZ.d)();
+ 
+       function gZ(ZZ) {
+         var QZ;
+         (0, zZ.c)(null !== (QZ = UZ.getState().data) && void 0 !== QZ ? QZ : [], fZ, ZZ) ? iZ.k.showMessage({
+           translationKey: "homePage:outfitAlreadySaved"
+         }): UZ.save(ZZ, fZ)
+       }
+       return (0, aZ.useEffect)((() => {
+         UZ.ensureLoaded()
+       }), []), null === yZ || pZ !== NZ.whamm ? null : (0, VZ.jsxs)("div", {
+ ... (66 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L96-L103` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L221-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L221-L222) · [Before (L96-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L96-L103)

```diff
-             }) : (0, Kt.jsxs)("span", {
-               className: "SeasonPassHyperUpsellGiftText",
-               children: [" ", Dt("general:gift")]
-             })]
-           }), Wt && (0, Kt.jsx)(ft.b, {
-             className: "SeasonPassHyperUpsellTierGift",
-             source: "seasonPassTierGift"
-           })]
+             }, aZ)
+           }))
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L108-L113` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L230-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L230-L231) · [Before (L108-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L108-L113)

```diff
-     function Qt(tt) {
-       (0, Nt.g)(gt.c.id, Date.now()) ? (0, Mt.b)({
-         productId: Lt.g.id,
-         start: "me",
-         source: tt
-       }) : (0, nt.m)({
+     function TZ() {
+       (0, FZ.t)({
```

#### 8. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L115` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L233) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L115)

```diff
-         source: tt,
+         source: "characterCustomisation",
```

#### 9. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L160` → after: `L240-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L240-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L240-L245) · [Before (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L160)

```diff
-         reward: rt
+         JZ: fZ,
+         cZ: QZ,
+         missingRanks: aZ,
+         playerRanks: sZ,
+         canBuy: GZ,
+         closePopup: pZ
```

#### 10. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L164-L180` → after: `L249-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L249-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L249-L298) · [Before (L164-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L164-L180)

```diff
-       } = (0, Dt.B)(), {
-         userContext: kt
-       } = (0, Zt.e)(), St = (0, Ft.e)(), Nt = kt.getOwnedCosmeticPacks(), gt = (0, xt.t)(rt);
-       if ("cosmetic" !== rt.kind || null === rt.pack || !Nt.includes(rt.pack) || null === gt) return null;
-       const Lt = function(tt, rt, Bt) {
-         if (0 === Object.keys(Bt.cosmetics).length) return null === Bt.emote ? null : (0, yt.t)(tt).includes(Bt.emote) ? [] : [
-           ["emote", (0, yt.g)(tt, Bt.emote)]
-         ];
-         return (0, yt.q)(tt, Bt.cosmetics, rt)
-       }(kt, Nt, gt);
-       if (null === Lt) return null;
-       const Yt = 0 === Lt.length;
-       return (0, pt.jsxs)(Pt.g, {
-         className: "SeasonPassRewardPreviewEquip",
-         disabled: Yt,
-         onClick: () => {
- ... (1 more removed lines; see GitHub link above)
+       } = (0, KZ.J)(), rZ = (0, JZ.t)(Date.now()), NZ = IZ.n.find((ZZ => sZ.includes(ZZ.rank))), CZ = yZ((void 0 === NZ ? rZ : (0, JZ.l)(NZ.id)).nameKey), {
+         title: vZ,
+         subtitle: uZ,
+         textOpts: qZ,
+         soldRankUnlocks: zZ
+       } = function(ZZ, fZ, QZ, aZ) {
+         const sZ = ZZ.find((ZZ => !(0, IZ.f)(IZ.n, ZZ)));
+         if (void 0 === sZ) return {
+           title: QZ.unlockWithKey,
+           soldRankUnlocks: !0
+         };
+         if ("youtuber" === sZ) return {
+           title: "homePage:youtuberCape",
+           subtitle: "homePage:youtuberCapeHow",
+           textOpts: {
+             subtitle: {
+ ... (34 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L182-L184` → after: `L300-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L300-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L300-L310) · [Before (L182-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L182-L184)

```diff
-         children: [Yt && (0, pt.jsx)(it.b, {
-           name: "check"
-         }), Bt(Yt ? "seasonPass:equipped" : "seasonPass:equip")]
+         cancel: hZ ? {
+           text: "general:cancel",
+           onClick: pZ
+         } : void 0,
+         children: (0, VZ.jsx)("div", {
+           className: "RankLockedCosmeticPicture",
+           children: (0, VZ.jsx)(XZ.b, {
+             JZ: fZ,
+             cZ: QZ
+           })
+         })
```

#### 12. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L187-L189` → after: `L313-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L313-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L313-L376) · [Before (L187-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L187-L189)

```diff
-     var Ct = Bt(39504),
-       Vt = Bt(39508),
-       Tt = Bt(5401);
+     var mZ = QZ(39508),
+       lZ = QZ(4910);
+ 
+     function xZ(ZZ, fZ) {
+       const QZ = (0, vZ.i)(ZZ, fZ);
+       return void 0 === (null === QZ || void 0 === QZ ? void 0 : QZ.colourGroup) ? null : `${QZ.cosmeticPack}_${ZZ}_${QZ.colourGroup}`
+     }
+ 
+     function wZ(ZZ, fZ) {
+       const QZ = new Set,
+         aZ = new Set,
+         sZ = new Set;
+       for (const GZ of Object.keys(vZ.b[ZZ])) {
+         const pZ = xZ(ZZ, GZ);
+         null !== pZ && ((0, lZ.t)(ZZ, GZ, fZ) ? (aZ.add(pZ), (0, lZ.z)((0, vZ.i)(ZZ, GZ).cosmeticPack, fZ) || sZ.add(pZ)) : QZ.add(pZ))
+       }
+ ... (48 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L193-L203` → after: `L380-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L380-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L380-L385) · [Before (L193-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L193-L203)

```diff
-         reward: rt,
-         rewardKey: Bt,
-         tileState: St,
-         claiming: Nt,
-         hasHyperRank: gt,
-         skipPrice: Lt,
-         confirmedSkipPrice: Yt,
-         boostChoice: dt,
-         onClaim: xt,
-         closePreview: nt,
-         reopenPreview: Ut
+         emotes: fZ,
+         equippedEmoteIds: QZ,
+         ownedPacks: aZ,
+         onUpdateLoadout: sZ,
+         onEmoteSelected: GZ,
+         onEquipPreviewSkin: pZ
```

#### 14. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L206-L221` → after: `L388-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L388-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L388-L389) · [Before (L206-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L206-L221)

```diff
-         t: Mt,
-         selectedLanguage: Wt
-       } = (0, Dt.B)(), ft = (0, ht.usePurchasesAllowed)(), [Kt, Zt] = (0, kt.useState)(!1), [Xt, wt] = (0, kt.useState)(null), mt = (0, kt.useRef)(!1), yt = (0, kt.useRef)(!0), Ft = (0, kt.useRef)(Bt);
-       Ft.current = Bt;
-       const {
-         tier: ut
-       } = Bt, Jt = (0, Tt.c)(rt);
-       (0, kt.useEffect)((() => (yt.current = !0, () => {
-         yt.current = !1
-       })), []), (0, kt.useEffect)((() => {
-         null === Yt || mt.current || (mt.current = !0, Zt(!0), (0, Ct.d)(ut, Yt).then((tt => {
-           yt.current ? (Zt(!1), wt(tt)) : null !== tt && Ot.m.showMessage({
-             translationKey: tt
-           })
-         })))
-       }), [Yt, ut]);
+         t: yZ
+       } = (0, KZ.J)(), gZ = new Set(QZ), IZ = QZ.length >= NZ.j;
```

#### 15. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L223-L257` → after: `L391-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L391-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L391-L397) · [Before (L223-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L223-L257)

```diff
-         children: [(0, pt.jsxs)("div", {
-           className: "SeasonPassRewardPreviewActions",
-           children: ["claimed" === St && (0, pt.jsx)(st, {
-             reward: rt
-           }), "claimable" === St && (0, pt.jsx)(Pt.l, {
-             loading: Nt,
-             padDefaultFocus: !0,
-             onClick: () => {
-               xt(dt ? "use" : void 0)
-             },
-             children: Mt(dt ? "seasonPass:useNow" : "seasonPass:claimShort")
-           }), (null !== Lt || Kt) && (0, pt.jsx)(Pt.l, {
-             className: "SeasonPassRewardPreviewSkip",
-             loading: Kt,
-             padDefaultFocus: !0,
-             onClick: () => {
- ... (19 more removed lines; see GitHub link above)
+         children: [!1, (0, VZ.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, VZ.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+             children: yZ("emotes:equippedCount", {
+               count: QZ.length,
+               max: NZ.j
```

#### 16. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L259-L268` → after: `L399-L401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L399-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L399-L401) · [Before (L259-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L259-L268)

```diff
-           }), !gt && ft && (0, pt.jsxs)(Pt.q, {
-             className: "SeasonPassRewardPreviewHyper",
-             onClick: () => {
-               nt(), (0, Vt.i)(`seasonPassLocked:${Jt}`)
-             },
-             analyticsClick: {
-               id: "season_pass.get_hyper",
-               value: Jt
-             },
-             children: [(0, pt.jsx)(Qt.e, {}), " ", Mt("homePage:getHyperRank")]
+           }), (0, VZ.jsx)("span", {
+             className: "EmoteLoadoutSummaryHint SmallTextLight",
+             children: yZ("emotes:loadoutHint")
```

#### 17. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L270-L285` → after: `L403-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L403-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L403-L466) · [Before (L270-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L270-L285)

```diff
-         }), "claimable" === St && dt && (0, pt.jsxs)(ct.e, {
-           className: "SeasonPassRewardPreviewSaveForLater",
-           disabled: Nt,
-           onClick: () => {
-             const tt = Bt;
-             xt("save").then((rt => {
-               const Bt = Ft.current;
-               rt && yt.current && Bt.tier === tt.tier && Bt.track === tt.track && nt()
-             }))
-           },
-           children: [(0, pt.jsx)(bt.b, {}), Mt("seasonPass:saveForLater")]
-         }), null !== Xt && (0, pt.jsxs)("div", {
-           className: "SeasonPassRewardPreviewError SmallTextBold",
-           children: [(0, pt.jsx)(it.b, {
-             name: "triangle-exclamation"
-           }), " ", Mt(Xt)]
+         }), (0, VZ.jsx)("div", {
+           className: "CharCustomisationSectionItems",
+           children: fZ.map((ZZ => {
+             var fZ, pZ;
+             let {
+               cZ: NZ
+             } = ZZ;
+             const CZ = NZ,
+               KZ = QZ.indexOf(CZ),
+               vZ = -1 !== KZ,
+               uZ = (0, lZ.t)("emote", CZ, aZ),
+               qZ = uZ || !vZ && IZ;
+             return (0, VZ.jsxs)("div", {
+               className: rZ()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
+                 SelectedCharCustomPartWrapper: vZ
+               }),
+ ... (48 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L289-L300` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L470) · [Before (L289-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L289-L300)

```diff
-     var Jt = Bt(5387),
-       At = Bt(5029);
-     let qt = null;
- 
-     function zt(tt, rt) {
-       let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       lt((0, pt.jsx)(Ht, {
-         reward: tt,
-         rewardKey: rt,
-         confirmedSkipPrice: Bt
-       }))
-     }
+     var pf = QZ(1581);
```

#### 19. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L313` → after: `L474-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L474-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L474-L516) · [Before (L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L313)

```diff
-       null === (tt = qt) || void 0 === tt || tt.tearDownNotification()
+       let {
+         JZ: QZ,
+         cZ: aZ,
+         colourGroup: sZ,
+         onPickColour: GZ
+       } = ZZ;
+       const pZ = null === (fZ = (0, vZ.e)(aZ)) || void 0 === fZ ? void 0 : fZ[1].toString(),
+         yZ = sZ.colours.map(((ZZ, fZ) => ({
+           colour: ZZ,
+           index: fZ
+         }))).sort(((ZZ, fZ) => ZZ.colour.order - fZ.colour.order));
+       return (0, VZ.jsxs)(pf.d, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         className: "CharCustomisationPiecePanel",
+ ... (27 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L315-L321` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L518-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L518-L519) · [Before (L315-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L315-L321)

```diff
-     const et = {
-       held: "gift",
-       claimed: "check",
-       claimable: "gift",
-       needsHyper: "lock",
-       locked: "lock"
-     };
+     var rf = QZ(45864),
+       Nf = QZ(7242);
```

#### 21. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L326-L328` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L523) · [Before (L326-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L326-L328)

```diff
-         reward: Bt,
-         rewardKey: St,
-         confirmedSkipPrice: Lt
+         name: fZ
```

#### 22. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L331-L383` → after: `L526-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L526-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L526-L539) · [Before (L331-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L331-L383)

```diff
-         t: Yt,
-         selectedLanguage: dt
-       } = (0, Dt.B)(), {
-         userContext: ft
-       } = (0, Zt.e)(), Xt = (0, Ut.j)("listen"), ht = "loaded" === Xt.status ? Xt.view : null, Ot = (0, xt.z)(Bt), jt = (0, kt.useMemo)((() => null === Ot ? (0, xt.t)(Bt) : null), [Bt, Ot]), {
-         tier: Pt,
-         track: ct
-       } = St, bt = null !== ht && Pt === ht.config.tierCount, mt = null !== (rt = null === ht || void 0 === ht ? void 0 : ht.tileState(St)) && void 0 !== rt ? rt : null, yt = (0, Mt.c)((0, xt.q)(Bt)), Ft = (0, Jt.x)(), st = "superGemBonus" === Bt.kind && "claimed" === mt ? Bt.bun … [truncated]
-         bonuses: Ct,
-         loading: Vt
-       } = (0, At.d)(null !== st), Tt = null === st ? void 0 : Ct.get(st), qt = (null === Tt || void 0 === Tt ? void 0 : Tt.track) === ct ? "held" : mt;
-       return (0, pt.jsxs)("div", {
-         className: Nt()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${ct}`, {
-           SeasonPassRewardPreviewFinal: bt
-         }),
-         children: [(0, pt.jsx)(Wt.e, {
- ... (37 more removed lines; see GitHub link above)
+         t: QZ
+       } = (0, KZ.J)(), {
+         clientEscMenuOptions: aZ
+       } = (0, cZ.p)(["clientEscMenuOptions"]), sZ = aZ.ownCosmeticsInFirstPerson;
+       return (0, VZ.jsxs)("label", {
+         className: "CharCustomisationFirstPersonToggle",
+         children: [QZ("general:showInFirstPerson"), (0, VZ.jsx)(Nf.c, {
+           checked: (0, rf.f)(sZ, fZ),
+           onChange: ZZ => {
+             cZ.e.setClientEscMenuOptions({
+               ownCosmeticsInFirstPerson: {
+                 ...sZ,
+                 [fZ]: ZZ.target.checked
+               }
```

#### 23. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L385-L406` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L541) · [Before (L385-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L385-L406)

```diff
-           })]
-         }), null !== ht && null !== mt && "empty" !== mt && (0, pt.jsxs)(pt.Fragment, {
-           children: [!Vt && null !== qt && "empty" !== qt && (0, pt.jsxs)("div", {
-             className: Nt()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${qt}`),
-             children: [(0, pt.jsx)(it.b, {
-               name: et[qt]
-             }), vt(Yt, ht, St, qt, Bt)]
-           }), (0, pt.jsx)(ut, {
-             reward: Bt,
-             rewardKey: St,
-             tileState: mt,
-             claiming: "loaded" === Xt.status && Xt.claimingKeys.has((0, nt.z)(St)),
-             hasHyperRank: ht.state.hasHyperRank,
-             skipPrice: (0, nt.r)(ht) && ("free" === ct || ht.state.hasHyperRank) ? (0, gt.j)(ht.config, ht.state.xp, Pt) : null,
-             confirmedSkipPrice: Lt,
-             boostChoice: (0, nt.v)(Bt, ht, Ft),
- ... (6 more removed lines; see GitHub link above)
+           }
```

#### 24. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L411` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L567) · [Before (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L411)

```diff
-     function vt(tt, rt, Bt, kt, St) {
+     function vf(ZZ) {
```

#### 25. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L413-L414` → after: `L569-L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L569-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L569-L572) · [Before (L413-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L413-L414)

```diff
-         tier: Nt,
-         track: gt
+         get: {
+           kind: fZ,
+           pack: QZ
+         }
```

#### 26. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L416-L432` → after: `L574-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L574-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L574-L587) · [Before (L416-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L416-L432)

```diff
-       const Lt = "hyper" === gt && !rt.state.hasHyperRank;
-       switch (kt) {
-         case "held":
-           return "superGemBonus" === St.kind ? tt("superGemBonuses:previewHeld", {
-             bonus: St.bonusGems.toLocaleString()
-           }) : tt("seasonPass:claimed");
-         case "claimed":
-           return tt("seasonPass:claimed");
-         case "claimable":
-           return "superGemBonus" === St.kind ? tt("superGemBonuses:previewClaimable") : tt("seasonPass:previewClaimable");
-         case "needsHyper":
-           return tt("seasonPass:previewNeedsHyper");
-         default:
-           return (0, nt.r)(rt) ? tt(Lt ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
-             tier: Nt
-           }) : tt("seasonPass:seasonOver")
- ... (1 more removed lines; see GitHub link above)
+       const {
+         t: aZ
+       } = (0, KZ.J)();
+       return (0, VZ.jsxs)(nZ.J, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, If.f)(QZ, "triedOnGet")
+         },
+         children: [(0, VZ.jsx)(eZ.d, {
+           name: "store"
+         }), "characters" === fZ ? aZ("homePage:getPack", {
+           name: (0, Cf.i)(QZ)
+         }) : aZ(Kf[fZ])]
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L436-L437` → after: `L592-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L592-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L592-L598) · [Before (L436-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L436-L437)

```diff
-       return void 0 !== tt && !((rt = tt).endsWith("_none") || rt === Yt.e);
-       var rt
+       let {
+         locked: fZ,
+         children: QZ
+       } = ZZ;
+       return fZ ? (0, VZ.jsx)(zf, {
+         children: QZ
+       }) : QZ
```

#### 28. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L442-L443` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L604) · [Before (L442-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L442-L443)

```diff
-         outfit: rt,
-         fallback: Bt
+         children: QZ
```

#### 29. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L447-L470` → after: `L610-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L610-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L610-L615) · [Before (L447-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L447-L470)

```diff
-       } = (0, Zt.e)(), Nt = (0, kt.useRef)(null), {
-         previewEmote: gt,
-         playEmote: Yt
-       } = (0, Xt.h)(), [Dt, dt] = (0, kt.useState)(!1), xt = rt.emote, nt = It(rt.cosmetics.cape) || It(rt.cosmetics.back) ? Lt.d.showcase.yaw : null;
-       return Dt && void 0 !== Bt ? Bt : (0, pt.jsx)("div", {
-         className: "SeasonPassRewardPreviewCharacter",
-         children: (0, pt.jsx)(ft.e, {
-           ref: Nt,
-           framing: "showcase",
-           forcedCosmetics: rt.cosmetics,
-           turntableFromYaw: nt,
-           Gd: gt.id,
-           emotePlaySeq: gt.seq,
-           onReady: () => {
-             var tt, rt;
-             null === (tt = Nt.current) || void 0 === tt || tt.resetCamera(), null === (rt = Nt.current) || void 0 === rt || rt.setAllCosmetics(St.getPlayerCosmetics())
- ... (8 more removed lines; see GitHub link above)
+       } = (0, GZ.d)(), pZ = null !== (fZ = sZ.dailyDrop) && void 0 !== fZ && fZ.hidden ? aZ("dailyDrop:lockedFromHidden") : aZ("dailyDrop:lockedFrom");
+       return (0, VZ.jsx)(sf.h, {
+         tooltipInner: (0, VZ.jsx)(VZ.Fragment, {
+           children: pZ
+         }),
+         children: QZ
```

#### 30. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L473-L489` → after: `L618-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L618-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L618-L620) · [Before (L473-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L473-L489)

```diff
-   },
-   39504: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => nt,
-       d: () => Ut
-     });
-     Bt(5534);
-     var kt = Bt(69),
-       St = Bt(1938),
-       Nt = Bt(4825),
-       gt = Bt(5304),
-       Lt = Bt(5359),
-       Yt = Bt(4893),
-       Dt = Bt(5393),
-       dt = Bt(1338);
- 
- ... (1 more removed lines; see GitHub link above)
+     var hf = QZ(39792);
+     const of = (0, aZ.memo)((function(ZZ) {
+       var fZ, QZ, yZ, EZ, tZ, iZ;
```

#### 31. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L491` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L622-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L622-L624) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L491)

```diff
-         cancel: rt
+         sections: HZ,
+         jump: PZ,
+         onSectionShown: UZ
```

#### 32. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L493-L497` → after: `L626-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L626-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L626-L650) · [Before (L493-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L493-L497)

```diff
-       const Bt = null === (0, Lt.g)();
-       return (0, kt.useEffect)((() => {
-         Bt && rt()
-       }), [Bt]), null
-     }
+       const {
+         t: OZ
+       } = (0, KZ.J)(), {
+         userContext: FZ,
+         isUserContextUpdating: BZ
+       } = (0, GZ.d)(), Qf = (0, sZ.b)(), {
+         gameState: af
+       } = (0, cZ.p)(["gameState"]), sf = (0, hf.d)(FZ), [pf, Nf] = (0, aZ.useState)(null !== (fZ = null === sf || void 0 === sf ? void 0 : sf.triedOn) && void 0 !== fZ ? fZ : {}), [If, Cf] = (0, aZ.useState)(null !== (QZ = null === sf || void 0 === sf ? void 0 : sf.colourIdx) &&  … [truncated]
+         previewEmote: of,
+         triggerEmote: nf
+       } = (0, hZ.f)(), Jf = (0, aZ.useRef)(NZ.p.reduce(((ZZ, fZ) => (ZZ[fZ] = (0, qZ.d)(fZ), ZZ)), {})), bf = (0, aZ.useRef)(!1), Af = (0, aZ.useRef)(null), {
+         listRef: Wf,
+         listProps: Sf,
+         isSectionDrawn: Lf,
+         sectionRef: ef,
+         scrollTop: Mf
+ ... (9 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L499-L504` → after: `L652-L925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L652-L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L652-L925) · [Before (L499-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L499-L504)

```diff
-     function nt(tt, rt, Bt, kt, St) {
-       return (0, Yt.n)(tt("seasonPass:skipTitle"), (St => (0, dt.jsxs)(dt.Fragment, {
-         children: [(0, dt.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, dt.jsx)(Dt.b, {
-             reward: Bt
+         function KZ() {
+           null !== gZ.current && (cancelAnimationFrame(gZ.current), gZ.current = null)
+         }
+ 
+         function vZ(ZZ, fZ, QZ) {
+           let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+             sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
+           const yZ = GZ.current,
+             rZ = yZ.scrollTop,
+             NZ = ZZ();
+           yZ.scrollTop = NZ, pZ.current = fZ ? NZ : yZ.scrollTop;
+           const IZ = yZ.scrollTop === rZ ? aZ + 1 : 0;
+           if (sZ <= 1 || IZ > 2 && (!fZ || Math.abs(yZ.scrollTop - NZ) < 1)) return gZ.current = null, void QZ();
+           gZ.current = requestAnimationFrame((() => {
+             vZ(ZZ, fZ, QZ, IZ, sZ - 1)
+           }))
+ ... (258 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L506-L515` → after: `L927-L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L927-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L927-L1110) · [Before (L506-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L506-L515)

```diff
-         }), (0, dt.jsxs)("div", {
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, dt.jsx)("b", {
-             children: tt("seasonPass:skipCardTitle", {
-               tier: kt
-             })
-           }), (0, dt.jsx)("span", {
-             children: tt("seasonPass:skipCardDetail", {
-               reward: (0, gt.o)(Bt, tt, rt)
-             })
+         }, fZ)
+       }
+ 
+       function GQ() {
+         return (0, VZ.jsxs)(VZ.Fragment, {
+           children: [!1, (0, VZ.jsx)(DZ, {
+             wornOutfit: (0, zZ.m)(Jf.current),
+             onApply: ZZ => {
+               kf(ZZ)
+             }
+           }), (0, VZ.jsx)("div", {
+             className: "CharacterPresetsGrid",
+             children: xf.map((ZZ => {
+               let [fZ, QZ] = ZZ;
+               const {
+                 cosmetics: aZ
+ ... (168 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L517-L528` → after: `L1112-L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1112-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L1112-L1114) · [Before (L517-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L517-L528)

```diff
-         }), (0, dt.jsx)(xt, {
-           cancel: St
-         })]
-       })), St, "seasonPassSkip")
-     }
-     async function Ut(tt, rt) {
-       const Bt = await Lt.d.skipToTier(tt, rt);
-       return Nt.premiumCurrencyWalletStore.refresh(), null === Bt && (0, St.reportAnalyticsClick)({
-         id: "season_pass.skip_done",
-         value: `${tt}:${rt}`
-       }), Bt
-     }
+         })
+       })
+     }))
```

#### 36. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L530` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L1116) · [Before (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L530)

```diff
-   39033: (tt, rt, Bt) => {
+   39508: (ZZ, fZ, QZ) => {
```

#### 37. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L533` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L1119) · [Before (L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L533)

```diff
-       h: () => gt
+       i: () => pZ
```

#### 38. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L535-L536` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1121-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L1121-L1122) · [Before (L535-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L535-L536)

```diff
-     var kt = Bt(2571),
-       St = Bt(1960);
+     var aZ = QZ(2637),
+       sZ = QZ(1957);
```

#### 39. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L559-L560` → after: `L1145-L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1145-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L1145-L1146) · [Before (L559-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L559-L560)

```diff
-             UB: rt,
-             iB: Bt
+             JZ: fZ,
+             cZ: QZ
```

#### 40. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L566` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L1152) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L566)

```diff
-             UB: St
+             JZ: sZ
```

#### 41. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L571` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L1157) · [Before (L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L571)

```diff
-                 UB: kt
+                 JZ: aZ
```

#### 42. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L577` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L1163) · [Before (L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L577)

```diff
-         const gt = St.e.updateCosmetics(tt, rt).then((() => (kt(!0), !0)), (tt => (console.error("Failed to update cosmetics", tt), kt(!1), !1))),
+         const pZ = sZ.c.updateCosmetics(ZZ, fZ).then((() => (aZ(!0), !0)), (ZZ => (console.error("Failed to update cosmetics", ZZ), aZ(!1), !1))),
```

#### 43. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L614-L615` → after: `L1200-L1201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1200-L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L1200-L1201) · [Before (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L614-L615)

```diff
-           UB: Bt,
-           iB: St
+           JZ: QZ,
+           cZ: sZ
```

#### 44. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L619-L620` → after: `L1205-L1352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1205-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/277.js#L1205-L1352) · [Before (L619-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/277.js#L619-L620)

```diff
-   39525: () => {},
-   39533: () => {}
+   39792: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => IZ,
+       d: () => uZ,
+       h: () => qZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(481),
+       GZ = QZ(20),
+       pZ = QZ(1381),
+       yZ = QZ(4910),
+       rZ = QZ(4913),
+       NZ = QZ(23);
+     let gZ = null;
+ 
+     function IZ() {
+ ... (132 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [278, 279];
+ export const ids = [278];
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L4-L8) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L4-L6)

```diff
-   39054: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       GemsBought: () => ot
+   39985: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => nZ,
+       g: () => JZ,
+       j: () => oZ
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L9` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L10) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L8-L9)

```diff
-     var kt = Bt(69),
-       St = Bt(1313),
+     var aZ = QZ(1360),
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L11-L42` → after: `L12-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L12-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L12-L25) · [Before (L11-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L11-L42)

```diff
-       gt = Bt(1452),
-       Lt = Bt(4688),
-       Yt = Bt(39058),
-       Dt = Bt(7135),
-       dt = Bt(4354),
-       xt = Bt(5180),
-       nt = Bt(3188),
-       Ut = Bt(6239),
-       Mt = Bt(4950),
-       it = Bt(4833),
-       Wt = Bt(4825),
-       ft = Bt(4839),
-       Kt = Bt(1338);
-     const Zt = (0, kt.forwardRef)((function(tt, rt) {
-         var Bt, kt;
-         let {
- ... (16 more removed lines; see GitHub link above)
+       GZ = QZ(2021),
+       pZ = QZ(437),
+       yZ = QZ(4440),
+       rZ = QZ(1509),
+       NZ = QZ(2737),
+       gZ = QZ(1909),
+       IZ = QZ(2838),
+       CZ = QZ(3283),
+       KZ = QZ(3365),
+       vZ = QZ(5022),
+       uZ = QZ(4015),
+       qZ = QZ(5305),
+       zZ = QZ(5779),
+       hZ = QZ(1395);
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L45-L71` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L28-L30) · [Before (L45-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L45-L71)

```diff
-       let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       try {
-         const kt = Yt.soundManager.play(tt, rt);
-         1 !== Bt && kt.rate(Bt)
-       } catch (kt) {
-         console.warn("[gems-bought] a sound failed to play", kt)
-       }
-     }
- 
-     function Ot(tt) {
-       const rt = tt.getBoundingClientRect();
-       if (0 === rt.width || 0 === rt.height) return !1;
-       for (const Bt of document.elementsFromPoint(rt.left + rt.width / 2, rt.top + rt.height / 2))
-         if (null === Bt.closest(".GemsBoughtScreen")) {
-           if (tt.contains(Bt)) return !0;
-           if (!Pt(Bt)) return !1
- ... (11 more removed lines; see GitHub link above)
+       (0, NZ.usePurchasesAllowed)(), (0, qZ.i)();
+       const QZ = fZ && (0, GZ.f)(pZ.d.id, Date.now());
+       return (0, uZ.h)() && (!ZZ || QZ)
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L76-L239` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L35-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L35-L37) · [Before (L76-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L76-L239)

```diff
-         flight: rt,
-         count: Bt,
-         total: St,
-         endAfterMs: Nt = wt,
-         takeHeld: gt,
-         onDone: Lt
-       } = tt;
-       const Yt = (0, kt.useRef)([]),
-         Dt = (0, kt.useRef)(Lt);
-       Dt.current = Lt;
-       const xt = (0, kt.useRef)(gt);
-       xt.current = gt;
-       const nt = (0, kt.useRef)(null);
-       return (0, kt.useEffect)((() => {
-         if (null === rt) return;
-         const {
- ... (148 more removed lines; see GitHub link above)
+         waitingCount: fZ,
+         hasHyperRank: QZ,
+         accruing: aZ
```

#### 7. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L243` → after: `L41-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L41-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L41-L208) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L243)

```diff
-       } = (0, gt.B)(), [it, Wt] = (0, kt.useState)("load"), [Xt, Qt] = (0, kt.useState)(null), [wt, jt] = (0, kt.useState)(!1), [Pt] = (0, kt.useState)(Lt.d), ot = (0, kt.useRef)(null), et = (0, kt.useRef)(null), Ht = (0, kt.useRef)(it);
+       } = (0, rZ.J)(), CZ = oZ(QZ, aZ), uZ = aZ && (0, GZ.f)(pZ.d.id, Date.now()), qZ = (0, zZ.e)(CZ && uZ);
+       if (!CZ) return null;
+       const nZ = () => {
+           (0, vZ.e)({
+             productId: yZ.l.id,
+             start: "ask",
+             source: "seasonPassGift"
+           })
+         },
+         cZ = sZ()("SeasonPassHyperUpsell", {
+           SeasonPassHyperUpsellWithTierGift: qZ
+         });
+       return QZ ? (0, hZ.jsxs)("div", {
+         className: cZ,
+         children: [(0, hZ.jsxs)(gZ.q, {
+           className: "SeasonPassHyperUpsellButton",
+ ... (152 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L245-L299` → after: `L210-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L210-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L210-L218) · [Before (L245-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L245-L299)

```diff
-       const vt = null !== (rt = lt[Bt.tier]) && void 0 !== rt ? rt : lt[0],
-         It = nt.c[Bt.tier],
-         Gt = Bt.bonus > 0 && null !== Bt.bonusTrack,
-         [Rt, Et] = (0, kt.useState)(Pt);
-       (0, Ut.e)(Rt ? "unseen" : null), (0, kt.useEffect)((() => {
-         const tt = setTimeout((() => {
-           Et(!0)
-         }), ut + 100);
-         return () => {
-           clearTimeout(tt)
-         }
-       }), []);
-       const tr = !Pt && void 0 !== Bt.heldInWallet,
-         rr = (0, kt.useRef)(null),
-         [Br, kr] = (0, kt.useState)(!1);
- 
- ... (39 more removed lines; see GitHub link above)
+       const {
+         tier: UZ
+       } = QZ, kZ = (0, PZ.e)(fZ);
+       (0, aZ.useEffect)((() => (XZ.current = !0, () => {
+         XZ.current = !1
+       })), []), (0, aZ.useEffect)((() => {
+         null === rZ || MZ.current || (MZ.current = !0, oZ(!0), (0, iZ.f)(UZ, rZ).then((ZZ => {
+           XZ.current ? (oZ(!1), cZ(ZZ)) : null !== ZZ && AZ.k.showMessage({
+             translationKey: ZZ
```

#### 9. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L301-L307` → after: `L220-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L220-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L220-L278) · [Before (L301-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L301-L307)

```diff
-         }
-       }), []);
-       const [Yr, Dr] = (0, kt.useState)(!1);
-       (0, kt.useEffect)((() => {
-         let tt = !0;
-         const rt = () => {
-             tt && Dr(!0)
+         })))
+       }), [rZ, UZ]);
+       return (0, EZ.jsxs)(EZ.Fragment, {
+         children: [(0, EZ.jsxs)("div", {
+           className: "SeasonPassRewardPreviewActions",
+           children: ["claimed" === sZ && (0, EZ.jsx)(tZ, {
+             reward: fZ
+           }), "claimable" === sZ && (0, EZ.jsx)(SZ.k, {
+             loading: GZ,
+             padDefaultFocus: !0,
+             onClick: () => {
+               IZ(gZ ? "use" : void 0)
+             },
+             children: vZ(gZ ? "seasonPass:useNow" : "seasonPass:claimShort")
+           }), (null !== yZ || hZ) && (0, EZ.jsx)(SZ.k, {
+             className: "SeasonPassRewardPreviewSkip",
+ ... (43 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L309-L325` → after: `L280-L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L280-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L280-L467) · [Before (L309-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L309-L325)

```diff
-           Bt = setTimeout(rt, st),
-           kt = ot.current;
-         kt && kt.decode().then(rt, rt);
-         for (const St of bt.c) Yt.soundManager.preload(St);
-         return () => {
-           tt = !1, clearTimeout(Bt)
-         }
-       }), []), (0, kt.useEffect)((() => {
-         Yr && Rt && Wt((tt => "load" === tt ? "show" : tt))
-       }), [Yr, Rt]), (0, kt.useEffect)((() => {
-         if ("show" === it) {
-           et.current = performance.now();
-           const tt = [setTimeout((() => {
-             ht(vt.sting, .7)
-           }), Tt), setTimeout((() => {
-             ht("exp_collect", .4)
- ... (1 more removed lines; see GitHub link above)
+           children: [(0, EZ.jsx)(eZ.d, {}), vZ("seasonPass:saveForLater")]
+         }), null !== nZ && (0, EZ.jsxs)("div", {
+           className: "SeasonPassRewardPreviewError SmallTextBold",
+           children: [(0, EZ.jsx)(uZ.d, {
+             name: "triangle-exclamation"
+           }), " ", vZ(nZ)]
+         })]
+       })
+     }
+     var kZ = QZ(5100),
+       VZ = QZ(5276);
+     let DZ = null;
+ 
+     function YZ(ZZ, fZ) {
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       OZ((0, EZ.jsx)(RZ, {
+ ... (172 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L460-L463` → after: `L474-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L474-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L474-L477) · [Before (L460-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L460-L463)

```diff
-   39058: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       soundManager: () => ft,
-       soundVolumes: () => it
+   39977: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => CZ,
+       f: () => KZ
```

#### 12. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L465-L530` → after: `L479-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L479-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L479-L536) · [Before (L465-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L465-L530)

```diff
-     var kt = Bt(13672),
-       St = Bt(8159),
-       Nt = Bt(13665),
-       gt = Bt(39064),
-       Lt = Bt(39109),
-       Yt = Bt(19),
-       Dt = Bt(13),
-       dt = Bt(39069),
-       xt = Bt(39073),
-       nt = Bt(39075),
-       Ut = Bt(39091),
-       Mt = Bt(39103);
-     const it = {
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
- ... (50 more removed lines; see GitHub link above)
+     QZ(5786);
+     var aZ = QZ(74),
+       sZ = QZ(1937),
+       GZ = QZ(4988),
+       pZ = QZ(5591),
+       yZ = QZ(5055),
+       rZ = QZ(5125),
+       NZ = QZ(5609),
+       gZ = QZ(1395);
+ 
+     function IZ(ZZ) {
+       let {
+         cancel: fZ
+       } = ZZ;
+       const QZ = null === (0, yZ.d)();
+       return (0, aZ.useEffect)((() => {
+ ... (42 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L533-L534` → after: `L539-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L539-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L539-L583) · [Before (L533-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L533-L534)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Yt.g.subscribe("appManagerUpdated|soundVolume", (tt => {
-           for (const rt of Object.values(this.stereoSounds)) rt.setGlobalVolume(tt)
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
+       }
+       save(ZZ, fZ) {
+         ZZ !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ZZ;
+         for (const [aZ, sZ] of fZ) this.pending.set(aZ, sZ);
+         if (null !== this.timer) return;
+         const QZ = this.lastSentAt + 1100 - Date.now();
+         QZ <= 0 ? this.send(ZZ) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), QZ), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L537-L561` → after: `L586-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L586-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L586-L615) · [Before (L537-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L537-L561)

```diff
-       play(tt, rt) {
-         const Bt = this.loadSound(this.stereoSounds, tt).play();
-         return Bt.setRelativeVolume(rt), Bt
-       }
-       preload(tt) {
-         const rt = (0, kt.q)(tt) ? [tt] : (0, kt.y)(tt);
-         if (0 === rt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
-         for (const Bt of rt) this.loadSound(this.stereoSounds, Bt)
-       }
-       preloadAtIdle(tt) {
-         let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt.c;
-         const Bt = tt.filter((tt => !this.idlePreloads.has(tt)));
-         for (const St of Bt) this.idlePreloads.add(St);
-         const kt = this.idlePreloadGeneration;
-         (0, xt.c)(Bt, {
-           ...rt,
- ... (9 more removed lines; see GitHub link above)
+       get sendCount() {
+         return this.sends
+       }
+       failedSince(ZZ) {
+         return [...this.unsaved.values()].some((fZ => fZ > ZZ))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((ZZ => {
+           this.heldWaiters.push(ZZ)
+         }))
+       }
+     };
+ 
+     function pZ() {
+       const ZZ = GZ.sendCount;
+       return {
+ ... (14 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L563-L586` → after: `L617-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L617-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/278.js#L617-L620) · [Before (L563-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/278.js#L563-L586)

```diff
-       }
-       loadSound(tt, rt) {
-         const Bt = tt[rt];
-         if (Bt) return Bt;
-         const St = this.makeSound(tt, rt);
-         for (const gt of null !== (Nt = (0, kt.t)(rt)) && void 0 !== Nt ? Nt : []) {
-           var Nt;
-           tt[gt] || this.makeSound(tt, gt)
-         }
-         return St
-       }
-       makeSound(tt, rt) {
-         (0, Ut.c)(rt);
-         const Bt = new Wt(rt, Dt.e.get("soundVolume"));
-         return tt[rt] = Bt, Bt
-       }
- ... (8 more removed lines; see GitHub link above)
+     }
+   },
+   39993: () => {},
+   39997: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [279];
+ export const ids = [279, 280];
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L4-L460) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L4)

```diff
-   39058: (tt, rt, Bt) => {
+   39525: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       GemsBought: () => FZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(1509),
+       yZ = QZ(4844),
+       rZ = QZ(39528),
+       NZ = QZ(7453),
+       gZ = QZ(4513),
+       IZ = QZ(5440),
+       CZ = QZ(3289),
+       KZ = QZ(6494),
+       vZ = QZ(5191),
+ ... (441 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L9-L20` → after: `L465-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L465-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L465-L476) · [Before (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L9-L20)

```diff
-     var kt = Bt(13672),
-       St = Bt(8159),
-       Nt = Bt(13665),
-       gt = Bt(39064),
-       Lt = Bt(39109),
-       Yt = Bt(19),
-       Dt = Bt(13),
-       dt = Bt(39069),
-       xt = Bt(39073),
-       nt = Bt(39075),
-       Ut = Bt(39091),
-       Mt = Bt(39103);
+     var aZ = QZ(13968),
+       sZ = QZ(8451),
+       GZ = QZ(13962),
+       pZ = QZ(39533),
+       yZ = QZ(39577),
+       rZ = QZ(23),
+       NZ = QZ(20),
+       gZ = QZ(39538),
+       IZ = QZ(39545),
+       CZ = QZ(39554),
+       KZ = QZ(39564),
+       vZ = QZ(39569);
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L31` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L487) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L31)

```diff
-           src: [...(0, kt.v)(tt).src],
+           src: [...(0, aZ.q)(ZZ).src],
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L36` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L492) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L36)

```diff
-         const tt = this._howl.play(Nt.e);
+         const ZZ = this._howl.play(GZ.b);
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L53` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L509) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L53)

```diff
-             const kt = Dt.e.get("soundOnFromAd") ? Bt : 0,
+             const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
```

#### 7. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L67` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L523) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L67)

```diff
-         (0, Nt.i)(this._howl, (() => {
+         (0, GZ.g)(this._howl, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L77` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L533) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L77)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Yt.g.subscribe("appManagerUpdated|soundVolume", (tt => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
```

#### 9. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L86-L87` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L542-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L542-L543) · [Before (L86-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L86-L87)

```diff
-         const rt = (0, kt.q)(tt) ? [tt] : (0, kt.y)(tt);
-         if (0 === rt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
+         const fZ = (0, aZ.m)(ZZ) ? [ZZ] : (0, aZ.r)(ZZ);
+         if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
```

#### 10. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L91` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L547) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L91)

```diff
-         let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt.c;
+         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
```

#### 11. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L95` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L551) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L95)

```diff
-         (0, xt.c)(Bt, {
+         (0, IZ.b)(QZ, {
```

#### 12. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L97` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L553) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L97)

```diff
-           PB: () => kt !== this.idlePreloadGeneration,
+           GZ: () => aZ !== this.idlePreloadGeneration,
```

#### 13. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L112` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L568) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L112)

```diff
-         for (const gt of null !== (Nt = (0, kt.t)(rt)) && void 0 !== Nt ? Nt : []) {
+         for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
```

#### 14. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L124` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L580) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L124)

```diff
-         (0, Mt.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 15. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L127` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/279.js#L583) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/279.js#L127)

```diff
-         for (const [tt, rt] of Object.entries(this.stereoSounds)) !dt.b.has((0, kt.k)(tt)) && rt.loaded() && (rt.unloadOnceIdle(), delete this.stereoSounds[tt])
+         for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [279, 280];
+ export const ids = [280];
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L1148` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L4) · [Before (L4-L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L4-L1148)

```diff
-   42194: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       GiftOpening: () => Lr
-     });
-     var kt = Bt(69),
-       St = Bt(1313),
-       Nt = Bt.n(St),
-       gt = Bt(1452),
-       Lt = Bt(13),
-       Yt = Bt(1938),
-       Dt = Bt(4675),
-       dt = Bt(7135),
-       xt = Bt(1902),
-       nt = Bt(1815),
-       Ut = Bt(4354),
-       Mt = Bt(4670),
- ... (1129 more removed lines; see GitHub link above)
+   39528: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1153-L1164` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L9-L20) · [Before (L1153-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L1153-L1164)

```diff
-     var kt = Bt(13672),
-       St = Bt(8159),
-       Nt = Bt(13665),
-       gt = Bt(39064),
-       Lt = Bt(39109),
-       Yt = Bt(19),
-       Dt = Bt(13),
-       dt = Bt(39069),
-       xt = Bt(39073),
-       nt = Bt(39075),
-       Ut = Bt(39091),
-       Mt = Bt(39103);
+     var aZ = QZ(13968),
+       sZ = QZ(8451),
+       GZ = QZ(13962),
+       pZ = QZ(39533),
+       yZ = QZ(39577),
+       rZ = QZ(23),
+       NZ = QZ(20),
+       gZ = QZ(39538),
+       IZ = QZ(39545),
+       CZ = QZ(39554),
+       KZ = QZ(39564),
+       vZ = QZ(39569);
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1175` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L31) · [Before (L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L1175)

```diff
-           src: [...(0, kt.v)(tt).src],
+           src: [...(0, aZ.q)(ZZ).src],
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1180` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L36) · [Before (L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L1180)

```diff
-         const tt = this._howl.play(Nt.e);
+         const ZZ = this._howl.play(GZ.b);
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1197` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L53) · [Before (L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L1197)

```diff
-             const kt = Dt.e.get("soundOnFromAd") ? Bt : 0,
+             const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1211` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L67) · [Before (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L1211)

```diff
-         (0, Nt.i)(this._howl, (() => {
+         (0, GZ.g)(this._howl, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1221` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L77) · [Before (L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L1221)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Yt.g.subscribe("appManagerUpdated|soundVolume", (tt => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1230-L1231` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L86-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L86-L87) · [Before (L1230-L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L1230-L1231)

```diff
-         const rt = (0, kt.q)(tt) ? [tt] : (0, kt.y)(tt);
-         if (0 === rt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
+         const fZ = (0, aZ.m)(ZZ) ? [ZZ] : (0, aZ.r)(ZZ);
+         if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
```

#### 10. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1235` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L91) · [Before (L1235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L1235)

```diff
-         let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt.c;
+         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
```

#### 11. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1239` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L95) · [Before (L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L1239)

```diff
-         (0, xt.c)(Bt, {
+         (0, IZ.b)(QZ, {
```

#### 12. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1241` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L97) · [Before (L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L1241)

```diff
-           PB: () => kt !== this.idlePreloadGeneration,
+           GZ: () => aZ !== this.idlePreloadGeneration,
```

#### 13. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1256` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L112) · [Before (L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L1256)

```diff
-         for (const gt of null !== (Nt = (0, kt.t)(rt)) && void 0 !== Nt ? Nt : []) {
+         for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
```

#### 14. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1268` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L124) · [Before (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L1268)

```diff
-         (0, Mt.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 15. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L1271` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/280.js#L127) · [Before (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/280.js#L1271)

```diff
-         for (const [tt, rt] of Object.entries(this.stereoSounds)) !dt.b.has((0, kt.k)(tt)) && rt.loaded() && (rt.unloadOnceIdle(), delete this.stereoSounds[tt])
+         for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L2)

```diff
- export const ids = [279, 281];
+ export const ids = [280, 281];
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   42220: (tt, rt, Bt) => {
+   42649: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L6-L7)

```diff
-       openTeamRace: () => Or,
-       showTeamRaceResult: () => jr
+       GiftOpening: () => pf
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L9-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L8-L9) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L9-L10)

```diff
-     Bt(4866), Bt(39525), Bt(39533);
-     var kt = Bt(1313),
+     var aZ = QZ(74),
+       sZ = QZ(1360),
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L12-L70` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L11-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L11-L27) · [Before (L12-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L12-L70)

```diff
-       Nt = Bt(69),
-       gt = Bt(1452),
-       Lt = Bt(1781),
-       Yt = Bt(5304),
-       Dt = Bt(39058),
-       dt = Bt(39033),
-       xt = Bt(4747),
-       nt = Bt(4254),
-       Ut = Bt(1815),
-       Mt = Bt(3180),
-       it = Bt(1902),
-       Wt = Bt(1366),
-       ft = (Bt(5425), Bt(2662)),
-       Kt = Bt(3873),
-       Zt = Bt(5051),
-       Xt = Bt(2939),
- ... (43 more removed lines; see GitHub link above)
+       pZ = QZ(1509),
+       yZ = QZ(20),
+       rZ = QZ(1937),
+       NZ = QZ(4822),
+       gZ = QZ(7453),
+       IZ = QZ(1909),
+       CZ = QZ(1829),
+       KZ = QZ(4513),
+       vZ = QZ(4811),
+       uZ = QZ(4500),
+       qZ = QZ(1422),
+       zZ = QZ(6494),
+       hZ = QZ(1395);
+     const oZ = {
+       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
+       sweater: "\u2744"
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L74` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L31-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L31-L36) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L74)

```diff
-         race: rt
+         wrap: fZ,
+         className: QZ,
+         rootRef: aZ,
+         bodyRef: sZ,
+         lidRef: pZ,
+         seamRef: yZ
```

#### 7. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L76-L87` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L38-L41) · [Before (L76-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L76-L87)

```diff
-       const {
-         t: Bt
-       } = (0, gt.B)(), [kt, Lt] = rt.teams, Yt = Vt(rt), Dt = Yt[0], [dt, xt] = (0, Nt.useState)(50);
-       return (0, Nt.useEffect)((() => {
-         const tt = requestAnimationFrame((() => {
-           xt(Dt)
-         }));
-         return () => {
-           cancelAnimationFrame(tt)
-         }
-       }), [Dt]), (0, Ft.jsxs)("div", {
-         className: "TeamRaceVersus",
+       const rZ = oZ[fZ];
+       return (0, hZ.jsxs)("div", {
+         className: GZ()("GiftBox", `GiftBoxWrap_${fZ}`, QZ),
+         ref: aZ,
```

#### 8. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L89-L97` → after: `L43-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L43-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L43-L76) · [Before (L89-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L89-L97)

```diff
-           className: "TeamRaceVersusTeams",
-           children: rt.teams.map(((tt, kt) => {
-             let {
-               team: gt
-             } = tt;
-             return (0, Ft.jsxs)(Nt.Fragment, {
-               children: [1 === kt && (0, Ft.jsx)("div", {
-                 className: "TeamRaceVs",
-                 children: Bt("teamRace:vs")
+           className: "GiftBoxPlinth"
+         }), (0, hZ.jsxs)("div", {
+           className: "GiftBoxBody",
+           ref: sZ,
+           children: [(0, hZ.jsxs)("div", {
+             className: "GiftBoxCube",
+             children: [(0, hZ.jsxs)("div", {
+               className: "GiftBoxFace GiftBoxFront",
+               children: [rZ && (0, hZ.jsx)("span", {
+                 className: "GiftBoxPrint",
+                 children: rZ
+               }), "blocks" === fZ && (0, hZ.jsxs)("svg", {
+                 className: "GiftBoxCracks",
+                 viewBox: "0 0 100 80",
+                 "aria-hidden": !0,
+                 children: [(0, hZ.jsx)("polyline", {
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L99-L101` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L78) · [Before (L99-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L99-L101)

```diff
-                 className: St()("TeamRaceCrest", st(gt), {
-                   TeamRaceCrestOwn: gt === rt.own.team
-                 }),
+                 className: "GiftBoxBow",
```

#### 10. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L103-L118` → after: `L80-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L80-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L80-L84) · [Before (L103-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L103-L118)

```diff
-                   className: "TeamRaceCrestEmblem",
-                   children: (0, Ft.jsx)(yt.c, {
-                     team: gt,
-                     large: !0
-                   })
-                 }), (0, Ft.jsxs)("div", {
-                   className: "TeamRaceCrestText",
-                   children: [(0, Ft.jsx)("span", {
-                     className: "TeamRaceTeamName",
-                     children: pt(Bt, gt)
-                   }), (0, Ft.jsx)("span", {
-                     className: "TeamRaceShare",
-                     children: Bt("teamRace:share", {
-                       share: Yt[kt]
-                     })
-                   })]
+                   className: "GiftBoxBowLoop GiftBoxBowLeft"
+                 }), (0, hZ.jsx)("div", {
+                   className: "GiftBoxBowLoop GiftBoxBowRight"
+                 }), (0, hZ.jsx)("div", {
+                   className: "GiftBoxBowKnot"
```

#### 11. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L121-L136` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L87) · [Before (L121-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L121-L136)

```diff
-             }, gt)
-           }))
-         }), (0, Ft.jsxs)("div", {
-           className: St()("TeamRaceTugBar", st(Lt.team)),
-           role: "img",
-           "aria-label": Bt("teamRace:sharesA11y", {
-             first: pt(Bt, kt.team),
-             firstShare: Yt[0],
-             second: pt(Bt, Lt.team),
-             secondShare: Yt[1]
-           }),
-           children: [(0, Ft.jsx)("div", {
-             className: St()("TeamRaceTugFill", st(kt.team)),
-             style: {
-               transform: `scaleX(${dt/100})`
-             }
+             })]
```

#### 12. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L138-L141` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L89-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L89-L90) · [Before (L138-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L138-L141)

```diff
-             className: "TeamRaceTugEdge",
-             style: {
-               transform: `translateX(${dt}%)`
-             }
+             className: "GiftBoxSeam",
+             ref: yZ
```

#### 13. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L147-L174` → after: `L99-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L99-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L99-L108) · [Before (L147-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L147-L174)

```diff
-     function ut(tt) {
-       let {
-         race: rt
-       } = tt;
-       const {
-         t: Bt,
-         selectedLanguage: kt
-       } = (0, gt.B)();
-       if (Date.now() >= rt.endsAtMs) {
-         const tt = (0, gt.e)(kt.code, "teamRace:raceOver", rt.fixAtMs, {
-           day: "numeric",
-           month: "short"
-         });
-         return (0, Ft.jsx)("span", {
-           className: "TeamRaceOver SmallTextBold",
-           children: Bt("teamRace:raceOver", {
- ... (12 more removed lines; see GitHub link above)
+     function AZ(ZZ, fZ) {
+       const [QZ] = fZ.cosmeticPacks;
+       return void 0 !== QZ ? (0, bZ.i)(QZ) : fZ.superDays > 0 ? ZZ("paymentHistory:superRankDays", {
+         count: fZ.superDays
+       }) : fZ.hyperDays > 0 ? ZZ("paymentHistory:hyperRankDays", {
+         count: fZ.hyperDays
+       }) : void 0 !== fZ.seasonPassLevel ? ZZ("paymentHistory:seasonPassLevel", {
+         level: fZ.seasonPassLevel
+       }) : ZZ("paymentHistory:premiumCurrency", {
+         count: fZ.premiumCurrency
```

#### 14. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L230-L292` → after: `L116-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L116-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L116-L119) · [Before (L230-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L230-L292)

```diff
-       } = (0, gt.B)(), {
-         pack: Dt,
-         cut: dt
-       } = zt(Bt, kt), xt = "gloves" === kt ? function(tt) {
-         var rt, Bt;
-         const kt = qt(tt);
-         return null !== (rt = null !== (Bt = null === kt ? null : (0, ht.b)(kt)) && void 0 !== Bt ? Bt : (0, ht.f)("hands", At)) && void 0 !== rt ? rt : (0, ct.e)(Jt)
-       }(Bt) : null !== (rt = null === Dt ? null : (0, ht.b)(Dt)) && void 0 !== rt ? rt : (0, ct.e)(Jt), nt = St()("TeamRaceArt", Nt, {
-         TeamRaceArtFeet: dt
-       }), Mt = (0, Ft.jsx)("img", {
-         src: xt,
-         alt: "",
-         draggable: !1
-       });
-       return void 0 === Lt ? (0, Ft.jsx)("div", {
-         className: nt,
- ... (47 more removed lines; see GitHub link above)
+       } = (0, pZ.J)(), sZ = (0, cZ.h)(null !== (fZ = ZZ.message) && void 0 !== fZ ? fZ : "");
+       return null === sZ ? null : aZ(sZ.key, {
+         name: ZZ.recipientName,
+         tier: null !== (QZ = ZZ.tierLabel) && void 0 !== QZ ? QZ : ""
```

#### 15. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L302-L307` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L125-L126) · [Before (L302-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L302-L307)

```diff
-         prizes: rt,
-         piece: Bt,
-         reveal: kt = !1,
-         onOpen: Lt,
-         name: Yt = "",
-         children: Dt
+         gift: fZ,
+         shown: QZ
```

#### 16. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L311-L314` → after: `L130-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L130-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L130-L133) · [Before (L311-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L311-L314)

```diff
-       } = (0, gt.B)(), xt = (0, Nt.useRef)(null);
-       return (0, mt.e)(xt), (0, Ft.jsxs)("div", {
-         className: St()("TeamRaceHero", {
-           TeamRaceHeroReveal: kt
+       } = (0, pZ.J)(), sZ = WZ(fZ);
+       return (0, hZ.jsxs)("div", {
+         className: GZ()("GiftOpeningCard", {
+           GiftOpeningCardShown: QZ
```

#### 17. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L317-L333` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L136-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L136-L139) · [Before (L317-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L317-L333)

```diff
-           ref: xt,
-           className: "TeamRaceRays",
-           "aria-hidden": !0
-         }), kt && (0, Ft.jsx)(Rt, {}), kt && It(rt, Bt) ? (0, Ft.jsx)(vt, {
-           prizes: rt,
-           piece: Bt,
-           name: Yt
-         }) : (0, Ft.jsx)(et, {
-           prizes: rt,
-           piece: Bt,
-           className: "TeamRaceHeroArt",
-           onOpen: Lt
-         }), lt(rt, Bt) && (0, Ft.jsx)("div", {
-           className: "TeamRaceArtComing SmallTextBold",
-           children: dt("teamRace:artComingSoon")
-         }), void 0 !== Dt && (0, Ft.jsx)("div", {
- ... (1 more removed lines; see GitHub link above)
+           className: "GiftOpeningItem SmallTextBold",
+           children: AZ(aZ, fZ.items)
+         }), null !== sZ && (0, hZ.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
```

#### 18. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L453-L466` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L142-L143) · [Before (L453-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L453-L466)

```diff
-           className: "TeamRaceTiers",
-           children: nt.map((tt => {
-             let {
-               piece: rt,
-               title: Bt
-             } = tt;
-             return (0, Ft.jsx)(gr, {
-               prizes: Yt,
-               piece: rt,
-               title: Bt,
-               own: dt === rt,
-               onOpen: Nt
-             }, rt)
-           }))
+           className: "GiftOpeningFrom SmallTextLight",
+           children: fZ.senderName
```

#### 19. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L473-L478` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L150) · [Before (L473-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L473-L478)

```diff
-         prizes: rt,
-         piece: Bt,
-         title: kt,
-         own: Nt = !1,
-         className: Lt,
-         onOpen: Yt
+         gift: fZ
```

#### 20. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L480-L510` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L152-L155) · [Before (L480-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L480-L510)

```diff
-       const {
-         t: Dt
-       } = (0, gt.B)(), dt = rr(Dt, rt, Bt);
-       return (0, Ft.jsxs)("button", {
-         type: "button",
-         className: St()("TeamRaceTier", `TeamRaceTier-${Bt}`, Lt, {
-           TeamRaceTierOwn: Nt
-         }),
-         "aria-label": `${kt}: ${dt}. ${Dt("teamRace:seePrize")}`,
-         onClick: () => {
-           Yt(Bt)
-         },
-         children: [(0, Ft.jsx)(et, {
-           prizes: rt,
-           piece: Bt
-         }), (0, Ft.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+       const QZ = WZ(fZ);
+       return null === QZ ? null : (0, hZ.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${QZ}"`
```

#### 21. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L545-L546` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L161-L165) · [Before (L545-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L545-L546)

```diff
-         prizes: rt,
-         openPrize: Bt
+         gift: fZ,
+         preview: QZ,
+         analyticsValue: aZ,
+         onReplay: sZ,
+         onClose: GZ
```

#### 22. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L550-L572` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L169-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L169-L171) · [Before (L550-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L550-L572)

```diff
-       } = (0, gt.B)();
-       return (0, Ft.jsx)(gr, {
-         prizes: rt,
-         piece: "gloves",
-         title: kt("teamRace:hyperPiece"),
-         className: "TeamRaceHyperPiece",
-         onOpen: Bt
-       })
-     }
-     var Dr = Bt(1912),
-       dr = Bt(5068),
-       xr = Bt(5200);
- 
-     function nr(tt) {
-       let {
-         race: rt,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, pZ.J)(), {
+         gameState: gZ
+       } = (0, yZ.p)(["gameState"]), KZ = !QZ && fZ.items.cosmeticPacks.length > 0 && !(0, yZ.h)(gZ);
```

#### 23. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L574-L579` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L173-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L173-L177) · [Before (L574-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L574-L579)

```diff
-         className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
-         children: [(0, Ft.jsx)("div", {
-           className: "PremiumCurrencyPurchaseTitle SmallTextBold",
-           children: rr(Lt, Yt, kt)
-         }), (0, Ft.jsxs)("div", {
-           className: "TeamRacePrizeDetailStage",
+         className: "GiftOpeningButtons",
+         children: [QZ && (0, hZ.jsxs)(IZ.d, {
+           className: "GiftOpeningButton",
+           touchPressOn: "pointerup",
+           onClick: sZ,
```

#### 24. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L581-L618` → after: `L179-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L179-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L179-L195) · [Before (L581-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L581-L618)

```diff
-             outfit: dt
-           }), lt(Yt, kt) && (0, Ft.jsx)("div", {
-             className: "TeamRaceArtComing SmallTextBold",
-             children: Lt("teamRace:artComingSoon")
-           })]
-         }), null === rt.result && (0, Ft.jsxs)("div", {
-           className: "TeamRacePrizeDetailWho SmallTextBold",
-           children: ["boots" === kt && Lt(xt ? "teamRace:bootsGoTo" : "teamRace:bootsGoToAll", {
-             team: Dt
-           }), "boots" === kt && (0, Ft.jsx)("span", {
-             children: Lt("teamRace:bootsLosingTop", {
-               team: Dt,
-               places: rt.prizePlaces
-             })
-           }), "skin" === kt && Lt("teamRace:skinGoesTo", {
-             team: Dt,
- ... (22 more removed lines; see GitHub link above)
+             name: "rotate-right"
+           }), " ", NZ("giftOpening:replay")]
+         }), KZ && (0, hZ.jsx)(IZ.d, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !0,
+           touchPressOn: "pointerup",
+           onClick: () => {
+             (0, rZ.reportAnalyticsClick)({
+               id: "gift.open_customise",
+               value: aZ
+             }), (0, bZ.x)(), GZ()
+           },
+           children: NZ("general:customize")
+         }), (0, hZ.jsx)(IZ.d, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !KZ,
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L620` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L197) · [Before (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L620)

```diff
-           children: Lt("teamRace:back")
+           children: NZ(QZ ? "giftOpening:back" : "giftOpening:done")
```

#### 26. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L626-L639` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L220) · [Before (L626-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L626-L639)

```diff
-       const [Bt, kt] = (0, Nt.useState)(null);
-       return [null === Bt ? null : (0, Ft.jsx)(nr, {
-         race: tt,
-         team: Bt.team,
-         piece: Bt.piece,
-         back: () => {
-           kt(null)
-         }
-       }), function(tt) {
-         kt({
-           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rt,
-           piece: tt
-         })
-       }]
+       return "sting" === ZZ ? XZ[fZ] : dZ[ZZ]
```

#### 27. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L642-L667` → after: `L223-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L223-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L223-L229) · [Before (L642-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L642-L667)

```diff
-     function Mr(tt) {
-       let {
-         race: rt
-       } = tt;
-       const {
-         t: Bt
-       } = (0, gt.B)(), {
-         team: kt,
-         place: St,
-         prizeCutoff: Nt,
-         superGems: Lt
-       } = rt.own, Yt = pt(Bt, kt);
-       if (null !== rt.result) return null;
-       if (Lt > 0 && "rest" !== Sr(rt, St) || null === Nt) return null;
-       const Dt = Math.max(Nt - Lt + 1, 1);
-       return (0, Ft.jsx)("span", {
- ... (10 more removed lines; see GitHub link above)
+     function iZ(ZZ, fZ) {
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         MZ.soundManager.play(tZ(ZZ, fZ), EZ[ZZ]).rate(Math.pow(2, 2 * QZ / 12))
+       } catch (aZ) {
+         console.warn("[gift-opening] a sound failed to play", aZ)
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L669-L712` → after: `L231-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L231-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L231-L359) · [Before (L669-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L669-L712)

```diff
-     const ir = -1,
-       Wr = ["gold", "silver", "bronze"];
- 
-     function fr(tt) {
-       let {
-         race: rt,
-         team: Bt,
-         row: kt,
-         rowKey: Nt,
-         open: Lt,
-         toggle: Yt,
-         openPrize: Dt,
-         rowRef: dt
-       } = tt;
-       const {
-         t: xt
- ... (28 more removed lines; see GitHub link above)
+     const HZ = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class PZ {
+       constructor(ZZ, fZ) {
+         this.parts = ZZ, this.options = fZ, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(ZZ) {
+         this.phase = ZZ, this.options.onPhase(ZZ)
+       }
+       at(ZZ, fZ) {
+         this.timers.push(setTimeout(fZ, ZZ))
+       }
+       animate(ZZ, fZ, QZ) {
+         this.animations.push(ZZ.animate(fZ, {
+           fill: "forwards",
+           ...QZ
+         }))
+ ... (113 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L714-L782` → after: `L361-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L361-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L361-L551) · [Before (L714-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L714-L782)

```diff
-         }), (0, Ft.jsx)(Ot.h, {
-           className: "SeasonGiftingRowGems SmallTextBold",
-           amount: Mt
-         })]
-       });
-       return (0, Ft.jsxs)("li", {
-         ref: dt,
-         className: St()("TeamRaceRow", {
-           TeamRaceRowOpen: Lt,
-           TeamRaceRowBadgePlace: "top" === ft,
-           TeamRaceRowLastBadgePlace: nt === rt.topPlaces
-         }),
-         children: [Zt ? (0, Ft.jsx)("button", {
-           type: "button",
-           className: St()(ht, "TeamRaceRowButton"),
-           "aria-expanded": Lt,
- ... (53 more removed lines; see GitHub link above)
+         })), yZ.push({
+           opacity: 1,
+           transform: "translate(-50%, -50%) scale(1.3)"
+         }), this.animate(this.parts.seam, yZ, {
+           duration: sZ,
+           easing: "linear"
+         });
+         const rZ = this.parts.box.querySelector(".GiftBoxCracks");
+         rZ && this.animate(rZ, [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }], {
+           duration: sZ,
+           easing: "steps(3, end)"
+         });
+ ... (175 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L786-L872` → after: `L601-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L601-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L601-L605) · [Before (L786-L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L786-L872)

```diff
-       let {
-         race: rt,
-         teamState: Bt,
-         share: kt,
-         lists: Lt,
-         shown: Yt,
-         openPrize: Dt,
-         openKey: dt,
-         setOpenKey: xt,
-         scrollMemory: nt
-       } = tt;
-       const {
-         t: Ut
-       } = (0, gt.B)(), {
-         team: Mt,
-         top: it
- ... (71 more removed lines; see GitHub link above)
+       const fZ = VZ[ZZ];
+       return {
+         ...fZ,
+         burstAt: fZ.chargeMs + fZ.hitStopMs
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L875-L943` → after: `L613-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L613-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L613-L620) · [Before (L875-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L875-L943)

```diff
-     function Zr(tt) {
-       let {
-         race: rt,
-         lists: Bt
-       } = tt;
-       const {
-         t: kt
-       } = (0, gt.B)(), [Lt, Yt] = (0, Nt.useState)(rt.own.team), [Dt, dt] = Ur(rt, rt.own.team), [xt, nt] = (0, Nt.useState)({
-         sun: null,
-         moon: null
-       }), Ut = (tt, rt) => {
-         nt((Bt => ({
-           ...Bt,
-           [tt]: rt
-         })))
-       }, Mt = (0, Nt.useRef)({
- ... (53 more removed lines; see GitHub link above)
+     function OZ(ZZ, fZ, QZ) {
+       const aZ = document.createElement("canvas"),
+         sZ = Math.ceil(ZZ * fZ);
+       aZ.width = sZ, aZ.height = sZ;
+       const GZ = aZ.getContext("2d");
+       return GZ && QZ(GZ, sZ), {
+         image: aZ
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L948-L951` → after: `L623-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L623-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L623-L626) · [Before (L948-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L948-L951)

```diff
-     function wr(tt) {
-       (0, Nt.useEffect)((() => {
-         tt && Dt.soundManager.play("exp_levelup", .6)
-       }), [tt])
+     function FZ(ZZ, fZ) {
+       return OZ(16, fZ, ((fZ, QZ) => {
+         fZ.fillStyle = ZZ, fZ.fillRect(.3 * QZ, 0, .4 * QZ, QZ)
+       }))
```

#### 33. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L954-L962` → after: `L629-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L629-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L629-L632) · [Before (L954-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L954-L962)

```diff
-     function hr(tt) {
-       let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       Lt.NotificationProvider.showCustomPopup({
-         body: tt,
-         middleScreenPopupClassName: St()("PremiumCurrencyPurchasePopup TeamRacePopup", {
-           TeamRacePopupWide: rt
-         }),
-         unlockPointerKey: "teamRace"
-       })
+     function TZ(ZZ, fZ, QZ) {
+       return OZ(14, QZ, ((QZ, aZ) => {
+         QZ.fillStyle = fZ, QZ.fillRect(0, 0, aZ, aZ), QZ.fillStyle = ZZ, QZ.fillRect(0, 0, aZ, .35 * aZ)
+       }))
```

#### 34. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L966-L969` → after: `L636-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L636-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L636-L645) · [Before (L966-L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L966-L969)

```diff
-       null !== tt.result ? ((0, Xr.f)("result", tt.raceId, rt), jr(tt, tt.result, !0)) : (0, Xr.c)("intro", tt.raceId, rt) ? Pr(tt) : ((0, Xr.f)("intro", tt.raceId, rt), hr((rt => (0, Ft.jsx)(br, {
-         race: tt,
-         close: rt
-       }))))
+       return OZ(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, fZ, ((fZ, QZ) => {
+         const aZ = QZ / 2;
+         fZ.fillStyle = ZZ, fZ.beginPath();
+         for (let ZZ = 0; ZZ < 10; ZZ++) {
+           const QZ = ZZ % 2 === 0 ? aZ : .45 * aZ,
+             sZ = -Math.PI / 2 + ZZ * Math.PI / 5;
+           fZ.lineTo(aZ + Math.cos(sZ) * QZ, aZ + Math.sin(sZ) * QZ)
+         }
+         fZ.closePath(), fZ.fill()
+       }))
```

#### 35. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L973-L979` → after: `L649-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L649-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L649-L652) · [Before (L973-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L973-L979)

```diff
-       let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       hr((kt => (0, Ft.jsx)(ar, {
-         race: tt,
-         result: rt,
-         close: kt,
-         sting: Bt
-       })))
+       return OZ(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, fZ, ((fZ, QZ) => {
+         const aZ = fZ.createRadialGradient(QZ / 2, QZ / 2, 0, QZ / 2, QZ / 2, QZ / 2);
+         aZ.addColorStop(0, "rgba(255,255,255,1)"), aZ.addColorStop(.25, ZZ), aZ.addColorStop(1, "rgba(0,0,0,0)"), fZ.fillStyle = aZ, fZ.fillRect(0, 0, QZ, QZ)
+       }))
```

#### 36. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L983-L986` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L700-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L700-L701) · [Before (L983-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L983-L986)

```diff
-       hr((rt => (0, Ft.jsx)(Fr, {
-         opened: tt,
-         close: rt
-       })))
+       let [fZ, QZ] = ZZ;
+       return fZ + Math.random() * (QZ - fZ)
```

#### 37. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L990-L998` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L705) · [Before (L990-L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L990-L998)

```diff
-       let {
-         opened: rt
-       } = tt;
-       const Bt = (0, Qr.d)(!0, !0),
-         kt = "loaded" === Bt.status && Bt.race.raceId === rt.raceId;
-       return (0, Ft.jsx)(Zr, {
-         race: kt ? Bt.race : rt,
-         lists: kt ? "loaded" : "loading" === Bt.status ? "loading" : "error"
-       })
+       return ZZ[Math.floor(Math.random() * ZZ.length)]
```

#### 38. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1000-L1021` → after: `L707-L765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L707-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L707-L765) · [Before (L1000-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1000-L1021)

```diff
- 
-     function br(tt) {
-       let {
-         race: rt,
-         close: Bt
-       } = tt;
-       const {
-         t: kt,
-         selectedLanguage: Nt
-       } = (0, gt.B)(), Lt = rt.own.team, Yt = pt(kt, Lt), [Dt, dt] = Ur(rt, Lt);
-       if (wr(!0), null !== Dt) return Dt;
-       const xt = tt => (0, gt.e)(Nt.code, "teamRace:dates", tt, {
-         day: "numeric",
-         month: "short"
-       });
-       return (0, Ft.jsxs)("div", {
- ... (6 more removed lines; see GitHub link above)
+     class BZ {
+       constructor(ZZ, fZ) {
+         var QZ, aZ, sZ;
+         this.canvas = ZZ, this.options = fZ, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const fZ = Math.min(ZZ - this.lastAt, 50);
+           this.lastAt = ZZ, this.spawnLingering(fZ), this.step(fZ), this.draw();
+           const QZ = ZZ < this.embersUntil || ZZ < this.rainUntil;
+           this.frame = this.particles.length > 0 || QZ ? requestAnimationFrame(this.oC) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = ZZ.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, fZ.phone ? 1.5 : 2), this.sprites = (QZ = fZ.wrap, aZ = YZ[fZ.tier], sZ = this.scale, {
+           burst: lZ[QZ](sZ),
+           spark: mZ(aZ, sZ),
+           rain: [RZ("#ffc83d", sZ, 16), FZ("#ffc83d", sZ), FZ("#fff1b8", sZ)]
+         }), this.resize()
+       }
+       resize() {
+         const {
+ ... (43 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1023-L1042` → after: `L767-L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L767-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L767-L786) · [Before (L1023-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1023-L1042)

```diff
-         }), (0, Ft.jsxs)("div", {
-           className: St()("TeamRaceReveal", st(Lt)),
-           children: [(0, Ft.jsxs)("div", {
-             className: "TeamRaceRevealEmblem",
-             children: [(0, Ft.jsx)(Rt, {}), (0, Ft.jsx)(yt.c, {
-               team: Lt,
-               large: !0
-             })]
-           }), (0, Ft.jsx)("div", {
-             className: "PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam",
-             children: kt("teamRace:yourTeam", {
-               team: Yt
-             })
-           })]
-         }), (0, Ft.jsx)(Tt, {
-           race: rt
- ... (4 more removed lines; see GitHub link above)
+         }
+       }
+       burst(ZZ, fZ, QZ, aZ) {
+         const sZ = xZ[this.options.wrap];
+         for (let GZ = 0; GZ < this.count(QZ); GZ++) {
+           const QZ = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             GZ = wZ(sZ.speed);
+           this.add({
+             sprite: jZ(this.sprites.burst),
+             x: ZZ + 30 * (Math.random() - .5),
+             y: fZ,
+             Zq: Math.cos(QZ) * GZ,
+             vy: Math.sin(QZ) * GZ,
+             gravity: sZ.gravity,
+             drag: sZ.drag,
+             spin: 14 * (Math.random() - .5),
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1044-L1047` → after: `L788-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L788-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L788-L802) · [Before (L1044-L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1044-L1047)

```diff
-         }), (0, Ft.jsx)("div", {
-           className: "TeamRaceLine",
-           children: kt("teamRace:howItScores", {
-             team: Yt
+         }
+         for (let GZ = 0; GZ < this.count(16 + 8 * this.options.tier); GZ++) {
+           const QZ = Math.random() * Math.PI * 2,
+             aZ = wZ([300, 900]);
+           this.add({
+             sprite: this.sprites.spark,
+             x: ZZ,
+             y: fZ,
+             Zq: Math.cos(QZ) * aZ,
+             vy: Math.sin(QZ) * aZ,
+             gravity: 200,
+             drag: .05,
+             size: wZ([.4, .9]),
+             lifeMs: wZ([350, 700]),
+             additive: !0
```

#### 41. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1049-L1060` → after: `L804-L885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L804-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L804-L885) · [Before (L1049-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1049-L1060)

```diff
-         }), (0, Ft.jsx)(Nr, {
-           race: rt,
-           team: Lt,
-           openPrize: dt
-         }), (0, Ft.jsx)(it.l, {
-           className: "TeamRaceAction",
-           onClick: () => {
-             Bt(), Pr(rt)
-           },
-           children: kt("teamRace:letsGo")
-         })]
-       })
+         }
+       }
+       linger(ZZ, fZ, QZ) {
+         const aZ = performance.now();
+         this.embersX = ZZ, this.embersUntil = aZ + fZ, this.rainUntil = QZ ? aZ + Math.min(fZ, 1800) : 0, this.wake()
+       }
+       spawnLingering(ZZ) {
+         const {
+           clientWidth: fZ,
+           clientHeight: QZ
+         } = this.canvas, aZ = performance.now(), sZ = (aZ < this.embersUntil ? this.count(14) : 0) + (aZ < this.rainUntil ? this.count(50) : 0);
+         for (this.spawnCarry += sZ * ZZ / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, aZ < this.rainUntil && Math.random() < .75 ? this.add({
+           sprite: jZ(this.sprites.rain),
+           x: Math.random() * fZ,
+           y: -20,
+           Zq: 60 * (Math.random() - .5),
+ ... (66 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1065-L1067` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L896) · [Before (L1065-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1065-L1067)

```diff
-         race: rt,
-         close: Bt,
-         from: kt
+         request: fZ
```

#### 43. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1071-L1076` → after: `L900-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L900-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L900-L1021) · [Before (L1071-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1071-L1076)

```diff
-       } = (0, gt.B)();
-       return (0, Ft.jsxs)(it.X, {
-         className: "TeamRaceLeaderboardLink",
-         analyticsClick: {
-           id: "team_race.leaderboard",
-           value: kt
+       } = (0, pZ.J)(), {
+         userContext: sZ
+       } = (0, qZ.d)(), {
+         gift: oZ,
+         preview: cZ
+       } = fZ, {
+         isTouchScreen: bZ
+       } = (0, yZ.p)(["isTouchScreen"]), AZ = function(ZZ) {
+         var fZ;
+         const QZ = UZ.g.find((fZ => fZ.id === ZZ));
+         return null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.id) && void 0 !== fZ ? fZ : "classic"
+       }(oZ.wrap), WZ = (XZ = oZ.gems) >= kZ[3] ? 3 : XZ >= kZ[2] ? 2 : 1;
+       var XZ;
+       const dZ = `${AZ}:t${WZ}`,
+         [EZ] = (0, aZ.useState)((() => function(ZZ, fZ) {
+           const [QZ] = ZZ.cosmeticPacks;
+ ... (106 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1078-L1084` → after: `L1023-L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1023-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1023-L1028) · [Before (L1078-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1078-L1084)

```diff
-         onClick: () => {
-           Bt(),
-             function(tt) {
-               hr((() => (0, Ft.jsx)(cr, {
-                 opened: tt
-               })), !0)
-             }(rt)
+         rf = () => {
+           var ZZ;
+           cZ || (0, rZ.reportAnalyticsClick)({
+             id: "gift.open_skip",
+             value: `${dZ}:${iZ}`
+           }), null === (ZZ = jZ.current) || void 0 === ZZ || ZZ.skip()
```

#### 45. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1086-L1148` → after: `L1030-L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1030-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1030-L1046) · [Before (L1086-L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1086-L1148)

```diff
-         children: [(0, Ft.jsx)(Ut.b, {
-           name: "ranking-star"
-         }), " ", St("teamRace:leaderboard")]
-       })
-     }
- 
-     function yr(tt) {
-       let {
-         race: rt,
-         close: Bt
-       } = tt;
-       const {
-         t: kt
-       } = (0, gt.B)(), {
-         team: Nt,
-         superGems: Lt,
- ... (47 more removed lines; see GitHub link above)
+         Nf = FZ || lZ,
+         gf = "arrive" === iZ || "wait" === iZ || "charge" === iZ,
+         If = "charge" === iZ || "reveal" === iZ || "card" === iZ || "wait" === iZ && Nf,
+         Cf = {
+           "--gift-tier": YZ[WZ]
+         };
+       return (0, hZ.jsx)(gZ.e, {
+         className: "GiftOpeningScreen",
+         close: "done" === iZ ? yf : If ? rf : () => {},
+         togglePointerLock: !0,
+         forcePointerUnlock: !0,
+         globallyUniqueKey: "giftOpening",
+         closeOnPressBackground: !1,
+         children: (0, hZ.jsxs)("div", {
+           className: GZ()("GiftOpening", `GiftOpeningTier${WZ}`, `GiftOpeningPhase_${iZ}`),
+           style: Cf,
+ ... (1 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1150-L1251` → after: `L1048-L1096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1048-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1048-L1096) · [Before (L1150-L1251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1150-L1251)

```diff
-             className: "PremiumCurrencyPurchaseTitle SmallTextBold",
-             children: kt("teamRace:title")
-           }), (0, Ft.jsx)(ut, {
-             race: St
-           })]
-         }), (0, Ft.jsx)(Tt, {
-           race: St
-         }), (0, Ft.jsx)("div", {
-           className: "TeamRaceLine TeamRaceMostWins SmallTextBold",
-           children: (0, Ft.jsx)(kr, {
-             labelKey: "teamRace:mostWins"
-           })
-         }), (0, Ft.jsx)(yr, {
-           race: St,
-           close: Bt
-         }), (0, Ft.jsx)(Nr, {
- ... (86 more removed lines; see GitHub link above)
+             className: "GiftOpeningBackdrop"
+           }), (0, hZ.jsx)("div", {
+             className: "GiftOpeningRays"
+           }), (0, hZ.jsxs)("div", {
+             className: "GiftOpeningStage",
+             children: [(0, hZ.jsx)("div", {
+               className: "GiftOpeningBeam",
+               ref: pf.beam
+             }), (0, hZ.jsxs)("div", {
+               className: "GiftOpeningCharacter",
+               ref: pf.character,
+               children: [(0, hZ.jsx)(vZ.b, {
+                 ref: wZ,
+                 framing: "store",
+                 owner: "other",
+                 turntableFromYaw: gf ? null : NZ.c.store.yaw,
+ ... (33 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1253-L1264` → after: `L1098-L1100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1098-L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1098-L1100) · [Before (L1253-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1253-L1264)

```diff
-           })]
-         }), null !== Mt && (0, Ft.jsxs)(Gt, {
-           prizes: Qt,
-           piece: ht,
-           reveal: !0,
-           name: Ot,
-           onOpen: () => {
-             mt(ht)
-           },
-           children: [(0, Ft.jsx)("div", {
-             className: "TeamRaceHeroLabel SmallTextBold",
-             children: Lt("teamRace:youGot")
+           }), (0, hZ.jsx)("canvas", {
+             className: "GiftOpeningFx",
+             ref: pf.canvas
```

#### 48. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1266-L1316` → after: `L1102-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1102-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1102-L1124) · [Before (L1266-L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1266-L1316)

```diff
-             className: "TeamRaceHeroName",
-             children: Ot
-           }), "top" === Mt && (0, Ft.jsx)(Et, {
-             team: Kt
-           }), Zt > 0 && (0, Ft.jsx)(pr, {
-             className: "TeamRaceHeroScore",
-             race: rt,
-             result: Bt
-           })]
-         }), Pt && (0, Ft.jsx)(Yr, {
-           prizes: Qt,
-           openPrize: mt
-         }), (0, Ft.jsx)(Tt, {
-           race: rt
-         }), Xt && null === Mt && (0, Ft.jsx)("div", {
-           className: "TeamRaceLine",
- ... (35 more removed lines; see GitHub link above)
+             className: "GiftOpeningFlash",
+             ref: pf.flash
+           }), gf && (0, hZ.jsxs)("div", {
+             className: "GiftOpeningTitle",
+             children: [(0, hZ.jsx)("div", {
+               className: "SmallTextBold",
+               children: QZ("giftOpening:sentYou", {
+                 name: oZ.senderName
+               })
+             }), (0, hZ.jsx)(LZ, {
+               gift: oZ
+             })]
+           }), "wait" === iZ && Nf && (0, hZ.jsx)("div", {
+             className: "GiftOpeningHint SmallTextBold",
+             children: QZ("giftOpening:tapToOpen")
+           }), (0, hZ.jsx)(SZ, {
+ ... (7 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1319-L1328` → after: `L1127-L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1127-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1127-L1140) · [Before (L1319-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1319-L1328)

```diff
-               (kt(), null !== jt) && (! function(tt, rt) {
-                 for (const Nt of rt) null !== Nt && tt.addOwnedCosmeticPack(Nt);
-                 const Bt = tt.getOwnedCosmeticPacks(),
-                   kt = Object.assign({}, ...rt.map((tt => {
-                     var rt, Bt;
-                     return null !== (rt = null === tt ? null : null === (Bt = (0, Yt.k)(tt)) || void 0 === Bt ? void 0 : Bt.cosmetics) && void 0 !== rt ? rt : {}
-                   }))),
-                   St = (0, xt.q)(tt, kt, Bt);
-                 St.length > 0 && (0, dt.e)(tt, St)
-               }(ct, [jt, Pt && null !== (tt = Qt.hyperPack) && void 0 !== tt ? tt : null]), (0, nt.e)("packGranted"))
+               ("wait" !== iZ || Nf) && (null === (ZZ = jZ.current) || void 0 === ZZ || ZZ.tap())
+             }
+           }), If && (0, hZ.jsxs)(IZ.g, {
+             className: "GiftOpeningSkip",
+             onClick: rf,
+             children: [QZ("giftOpening:skip"), " ", (0, hZ.jsx)(CZ.d, {
+               name: "arrow-right"
+             })]
+           }), "done" === iZ && (0, hZ.jsx)(eZ, {
+             gift: oZ,
+             preview: cZ,
+             analyticsValue: dZ,
+             onReplay: () => {
+               OZ(VZ + 1)
```

#### 50. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1330` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1142) · [Before (L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1330)

```diff
-             children: Lt(null !== jt ? "teamRace:wearIt" : "general:ok")
+             onClose: yf
```

#### 51. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1332` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1144) · [Before (L1332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1332)

```diff
-         })]
+         })
```

#### 52. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1336` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1148) · [Before (L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1336)

```diff
-   39058: (tt, rt, Bt) => {
+   39528: (ZZ, fZ, QZ) => {
```

#### 53. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1341-L1352` → after: `L1153-L1164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1153-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1153-L1164) · [Before (L1341-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1341-L1352)

```diff
-     var kt = Bt(13672),
-       St = Bt(8159),
-       Nt = Bt(13665),
-       gt = Bt(39064),
-       Lt = Bt(39109),
-       Yt = Bt(19),
-       Dt = Bt(13),
-       dt = Bt(39069),
-       xt = Bt(39073),
-       nt = Bt(39075),
-       Ut = Bt(39091),
-       Mt = Bt(39103);
+     var aZ = QZ(13968),
+       sZ = QZ(8451),
+       GZ = QZ(13962),
+       pZ = QZ(39533),
+       yZ = QZ(39577),
+       rZ = QZ(23),
+       NZ = QZ(20),
+       gZ = QZ(39538),
+       IZ = QZ(39545),
+       CZ = QZ(39554),
+       KZ = QZ(39564),
+       vZ = QZ(39569);
```

#### 54. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1363` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1175) · [Before (L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1363)

```diff
-           src: [...(0, kt.v)(tt).src],
+           src: [...(0, aZ.q)(ZZ).src],
```

#### 55. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1368` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1180) · [Before (L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1368)

```diff
-         const tt = this._howl.play(Nt.e);
+         const ZZ = this._howl.play(GZ.b);
```

#### 56. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1385` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1197) · [Before (L1385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1385)

```diff
-             const kt = Dt.e.get("soundOnFromAd") ? Bt : 0,
+             const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
```

#### 57. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1399` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1211) · [Before (L1399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1399)

```diff
-         (0, Nt.i)(this._howl, (() => {
+         (0, GZ.g)(this._howl, (() => {
```

#### 58. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1409` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1221) · [Before (L1409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1409)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Yt.g.subscribe("appManagerUpdated|soundVolume", (tt => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
```

#### 59. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1418-L1419` → after: `L1230-L1231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1230-L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1230-L1231) · [Before (L1418-L1419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1418-L1419)

```diff
-         const rt = (0, kt.q)(tt) ? [tt] : (0, kt.y)(tt);
-         if (0 === rt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
+         const fZ = (0, aZ.m)(ZZ) ? [ZZ] : (0, aZ.r)(ZZ);
+         if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
```

#### 60. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1423` → after: `L1235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1235) · [Before (L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1423)

```diff
-         let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt.c;
+         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
```

#### 61. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1427` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1239) · [Before (L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1427)

```diff
-         (0, xt.c)(Bt, {
+         (0, IZ.b)(QZ, {
```

#### 62. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1429` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1241) · [Before (L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1429)

```diff
-           PB: () => kt !== this.idlePreloadGeneration,
+           GZ: () => aZ !== this.idlePreloadGeneration,
```

#### 63. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1444` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1256) · [Before (L1444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1444)

```diff
-         for (const gt of null !== (Nt = (0, kt.t)(rt)) && void 0 !== Nt ? Nt : []) {
+         for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
```

#### 64. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1456` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1268) · [Before (L1456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1456)

```diff
-         (0, Mt.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 65. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1459` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/281.js#L1271) · [Before (L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/281.js#L1459)

```diff
-         for (const [tt, rt] of Object.entries(this.stereoSounds)) !dt.b.has((0, kt.k)(tt)) && rt.loaded() && (rt.unloadOnceIdle(), delete this.stereoSounds[tt])
+         for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L2)

```diff
- export const ids = [282];
+ export const ids = [280, 282];
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L8` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L4-L28) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L4-L8)

```diff
-   39112: function(tt) {
-     var rt;
-     "undefined" !== typeof self && self, rt = function() {
-       return function(tt) {
-         var rt = {};
+   42672: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       openTeamRace: () => ef,
+       showTeamRaceResult: () => Mf
+     });
+     QZ(5034), QZ(39993), QZ(39997);
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(74),
+       pZ = QZ(1509),
+       yZ = QZ(1782),
+       rZ = QZ(5591),
+       NZ = QZ(39528),
+       gZ = QZ(39508),
+       IZ = QZ(4910),
+       CZ = QZ(4414),
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L10-L153` → after: `L30-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L30-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L30-L45) · [Before (L10-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L10-L153)

```diff
-         function Bt(kt) {
-           if (rt[kt]) return rt[kt].exports;
-           var St = rt[kt] = {
-             i: kt,
-             l: !1,
-             exports: {}
-           };
-           return tt[kt].call(St.exports, St, St.exports, Bt), St.l = !0, St.exports
-         }
-         return Bt.m = tt, Bt.c = rt, Bt.d = function(tt, rt, kt) {
-           Bt.o(tt, rt) || Object.defineProperty(tt, rt, {
-             configurable: !1,
-             enumerable: !0,
-             get: kt
-           })
-         }, Bt.n = function(tt) {
- ... (128 more removed lines; see GitHub link above)
+     function cZ(ZZ) {
+       return (0, hZ.x)() >= ZZ.endsAtMs
+     }
+ 
+     function bZ(ZZ) {
+       let {
+         race: fZ
+       } = ZZ;
+       const {
+         t: QZ,
+         selectedLanguage: aZ
+       } = (0, pZ.J)();
+       if ((0, oZ.h)(!0), cZ(fZ)) {
+         const ZZ = (0, pZ.i)(aZ.code, "teamRace:raceOver", fZ.fixAtMs, {
+           day: "numeric",
+           month: "short"
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L155-L158` → after: `L47-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L47-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L47-L78) · [Before (L155-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L155-L158)

```diff
-         var kt = Bt(4),
-           St = Bt(5),
-           Nt = Bt(11),
-           gt = Bt(12);
+         return (0, JZ.jsx)("span", {
+           className: "TeamRaceOver SmallTextBold",
+           children: QZ("teamRace:raceOver", {
+             date: ZZ
+           })
+         })
+       }
+       return (0, JZ.jsxs)("span", {
+         className: "TeamRaceClock",
+         children: [(0, JZ.jsx)(KZ.d, {
+           name: "hourglass"
+         }), (0, JZ.jsx)(nZ.e, {
+           toTime: fZ.endsAtMs,
+           short: !0,
+           now: hZ.x
+         })]
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L160-L188` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L80-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L80-L82) · [Before (L160-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L160-L188)

```diff
-         function Lt(tt) {
-           var rt = gt.locate(tt);
-           if (!rt) return null;
-           for (var Bt = 0, kt = rt; Bt < kt.length; Bt++) {
-             var Lt = kt[Bt],
-               Yt = Nt.extract(tt, Lt),
-               Dt = St.decode(Yt.matrix);
-             if (Dt) return {
-               binaryData: Dt.bytes,
-               data: Dt.text,
-               chunks: Dt.chunks,
-               version: Dt.version,
-               location: {
-                 topRightCorner: Yt.mappingFunction(Lt.dimension, 0),
-                 topLeftCorner: Yt.mappingFunction(0, 0),
-                 bottomRightCorner: Yt.mappingFunction(Lt.dimension, Lt.dimension),
- ... (13 more removed lines; see GitHub link above)
+     function UZ(ZZ, fZ) {
+       return ZZ(`teamRace:team_${fZ}`)
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L190-L209` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L84-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L84-L86) · [Before (L190-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L190-L209)

```diff
-         function Dt(tt, rt, Bt, St) {
-           void 0 === St && (St = {});
-           var Nt = Yt;
-           Object.keys(Nt || {}).forEach((function(tt) {
-             Nt[tt] = St[tt] || Nt[tt]
-           }));
-           var gt = "attemptBoth" === Nt.inversionAttempts || "invertFirst" === Nt.inversionAttempts,
-             Dt = "onlyInvert" === Nt.inversionAttempts || "invertFirst" === Nt.inversionAttempts,
-             dt = kt.binarize(tt, rt, Bt, gt),
-             xt = dt.binarized,
-             nt = dt.inverted,
-             Ut = Lt(Dt ? nt : xt);
-           return Ut || "attemptBoth" !== Nt.inversionAttempts && "invertFirst" !== Nt.inversionAttempts || (Ut = Lt(Dt ? xt : nt)), Ut
-         }
-         Dt.default = Dt, rt.default = Dt
-       }, function(tt, rt, Bt) {
- ... (4 more removed lines; see GitHub link above)
+     function kZ(ZZ) {
+       return `TeamRaceTeam-${ZZ}`
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L211-L278` → after: `L88-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L88-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L88-L101) · [Before (L211-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L211-L278)

```diff
-         function St(tt, rt, Bt) {
-           return tt < rt ? rt : tt > Bt ? Bt : tt
-         }
-         var Nt = function() {
-           function tt(tt, rt) {
-             this.width = tt, this.data = new Uint8ClampedArray(tt * rt)
-           }
-           return tt.prototype.get = function(tt, rt) {
-             return this.data[rt * this.width + tt]
-           }, tt.prototype.set = function(tt, rt, Bt) {
-             this.data[rt * this.width + tt] = Bt
-           }, tt
-         }();
-         rt.binarize = function(tt, rt, Bt, gt) {
-           if (tt.length !== rt * Bt * 4) throw new Error("Malformed data passed to binarizer.");
-           for (var Lt = new Nt(rt, Bt), Yt = 0; Yt < rt; Yt++)
- ... (52 more removed lines; see GitHub link above)
+     function VZ(ZZ) {
+       let {
+         team: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, pZ.J)();
+       return (0, JZ.jsxs)("span", {
+         className: sZ()("TeamRaceTeamName", kZ(fZ)),
+         children: [(0, JZ.jsx)(PZ.c, {
+           team: fZ
+         }), " ", UZ(QZ, fZ)]
+       })
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L280-L283` → after: `L103-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L103-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L103-L110) · [Before (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L280-L283)

```diff
-         function Lt(tt, rt) {
-           for (var Bt = tt ^ rt, kt = 0; Bt;) kt++, Bt &= Bt - 1;
-           return kt
-         }
+     function DZ(ZZ) {
+       const [fZ, QZ] = ZZ.teams, aZ = fZ.superGems + QZ.superGems;
+       if (aZ <= 0 || fZ.superGems === QZ.superGems) return [50, 50];
+       const sZ = fZ.superGems > QZ.superGems,
+         [GZ, pZ] = sZ ? [fZ.superGems, QZ.superGems] : [QZ.superGems, fZ.superGems],
+         yZ = pZ > 0 ? Math.min(Math.ceil(100 * GZ / aZ), 99) : 100;
+       return sZ ? [yZ, 100 - yZ] : [100 - yZ, yZ]
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L285-L286` → after: `L112-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L112-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L112-L124) · [Before (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L285-L286)

```diff
-         function Yt(tt, rt) {
-           return rt << 1 | tt
+     function YZ(ZZ) {
+       let {
+         race: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, pZ.J)(), [aZ, yZ] = fZ.teams, rZ = DZ(fZ), NZ = rZ[0], [gZ, IZ] = (0, GZ.useState)(50);
+       return (0, GZ.useEffect)((() => {
+         const ZZ = requestAnimationFrame((() => {
+           IZ(NZ)
+         }));
+         return () => {
+           cancelAnimationFrame(ZZ)
```

#### 10. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L288-L472` → after: `L126-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L126-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L126-L175) · [Before (L288-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L288-L472)

```diff
-         var Dt = [{
-             bits: 21522,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 0
-             }
-           }, {
-             bits: 20773,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 1
-             }
-           }, {
-             bits: 24188,
-             formatInfo: {
-               errorCorrectionLevel: 1,
- ... (169 more removed lines; see GitHub link above)
+       }), [NZ]), (0, JZ.jsxs)("div", {
+         className: "TeamRaceVersus",
+         children: [(0, JZ.jsx)("div", {
+           className: "TeamRaceVersusTeams",
+           children: fZ.teams.map(((ZZ, aZ) => {
+             let {
+               team: pZ
+             } = ZZ;
+             return (0, JZ.jsxs)(GZ.Fragment, {
+               children: [1 === aZ && (0, JZ.jsx)("div", {
+                 className: "TeamRaceVs",
+                 children: QZ("teamRace:vs")
+               }), (0, JZ.jsxs)("div", {
+                 className: sZ()("TeamRaceCrest", kZ(pZ), {
+                   TeamRaceCrestOwn: pZ === fZ.own.team
+                 }),
+ ... (34 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L474-L478` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L177-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L177-L180) · [Before (L474-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L474-L478)

```diff
-           }, {
-             bits: 11245,
-             formatInfo: {
-               errorCorrectionLevel: 2,
-               dataMask: 7
+           }), (0, JZ.jsx)("div", {
+             className: "TeamRaceTugEdge",
+             style: {
+               transform: `translateX(${gZ}%)`
```

#### 12. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L480-L497` → after: `L182-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L182-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L182-L187) · [Before (L480-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L480-L497)

```diff
-           }],
-           dt = [function(tt) {
-             return (tt.y + tt.x) % 2 === 0
-           }, function(tt) {
-             return tt.y % 2 === 0
-           }, function(tt) {
-             return tt.x % 3 === 0
-           }, function(tt) {
-             return (tt.y + tt.x) % 3 === 0
-           }, function(tt) {
-             return (Math.floor(tt.y / 2) + Math.floor(tt.x / 3)) % 2 === 0
-           }, function(tt) {
-             return tt.x * tt.y % 2 + tt.x * tt.y % 3 === 0
-           }, function(tt) {
-             return (tt.y * tt.x % 2 + tt.y * tt.x % 3) % 2 === 0
-           }, function(tt) {
- ... (2 more removed lines; see GitHub link above)
+           })]
+         })]
+       })
+     }
+     const OZ = "nova",
+       FZ = "hands_0";
```

#### 13. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L499-L527` → after: `L189-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L189-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L189-L192) · [Before (L499-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L499-L527)

```diff
-         function xt(tt, rt, Bt) {
-           for (var St = dt[Bt.dataMask], Nt = tt.height, gt = function(tt) {
-               var rt = 17 + 4 * tt.versionNumber,
-                 Bt = kt.BitMatrix.createEmpty(rt, rt);
-               Bt.setRegion(0, 0, 9, 9, !0), Bt.setRegion(rt - 8, 0, 8, 9, !0), Bt.setRegion(0, rt - 8, 9, 8, !0);
-               for (var St = 0, Nt = tt.alignmentPatternCenters; St < Nt.length; St++)
-                 for (var gt = Nt[St], Lt = 0, Yt = tt.alignmentPatternCenters; Lt < Yt.length; Lt++) {
-                   var Dt = Yt[Lt];
-                   6 === gt && 6 === Dt || 6 === gt && Dt === rt - 7 || gt === rt - 7 && 6 === Dt || Bt.setRegion(gt - 2, Dt - 2, 5, 5, !0)
-                 }
-               return Bt.setRegion(6, 9, 1, rt - 17, !0), Bt.setRegion(9, 6, rt - 17, 1, !0), tt.versionNumber > 6 && (Bt.setRegion(rt - 11, 0, 3, 6, !0), Bt.setRegion(0, rt - 11, 6, 3, !0)), Bt
-             }(rt), Lt = [], Dt = 0, xt = 0, nt = !0, Ut = Nt - 1; Ut > 0; Ut -= 2) {
-             6 === Ut && Ut--;
-             for (var Mt = 0; Mt < Nt; Mt++)
-               for (var it = nt ? Nt - 1 - Mt : Mt, Wt = 0; Wt < 2; Wt++) {
-                 var ft = Ut - Wt;
- ... (13 more removed lines; see GitHub link above)
+     function TZ(ZZ) {
+       var fZ;
+       return null !== (fZ = ZZ.hyperPack) && void 0 !== fZ ? fZ : null
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L529-L616` → after: `L194-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L194-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L194-L205) · [Before (L529-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L529-L616)

```diff
-         function nt(tt) {
-           var rt = function(tt) {
-             var rt = tt.height,
-               Bt = Math.floor((rt - 17) / 4);
-             if (Bt <= 6) return gt.VERSIONS[Bt - 1];
-             for (var kt = 0, St = 5; St >= 0; St--)
-               for (var Nt = rt - 9; Nt >= rt - 11; Nt--) kt = Yt(tt.get(Nt, St), kt);
-             var Dt = 0;
-             for (Nt = 5; Nt >= 0; Nt--)
-               for (St = rt - 9; St >= rt - 11; St--) Dt = Yt(tt.get(Nt, St), Dt);
-             for (var dt, xt = 1 / 0, nt = 0, Ut = gt.VERSIONS; nt < Ut.length; nt++) {
-               var Mt = Ut[nt];
-               if (Mt.infoBits === kt || Mt.infoBits === Dt) return Mt;
-               var it = Lt(kt, Mt.infoBits);
-               it < xt && (dt = Mt, xt = it), (it = Lt(Dt, Mt.infoBits)) < xt && (dt = Mt, xt = it)
-             }
- ... (72 more removed lines; see GitHub link above)
+     function RZ(ZZ, fZ) {
+       return "gloves" === fZ ? {
+         pack: TZ(ZZ),
+         cut: !1
+       } : "boots" === fZ && null !== ZZ.restPack ? {
+         pack: ZZ.restPack,
+         cut: !1
+       } : {
+         pack: ZZ.topPack,
+         cut: "boots" === fZ
+       }
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L618-L644` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L207-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L207-L209) · [Before (L618-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L618-L644)

```diff
-         function Lt(tt, rt) {
-           for (var Bt = [], kt = "", St = [10, 12, 14][rt], Nt = tt.readBits(St); Nt >= 3;) {
-             if ((Dt = tt.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
-             var gt = Math.floor(Dt / 100),
-               Lt = Math.floor(Dt / 10) % 10,
-               Yt = Dt % 10;
-             Bt.push(48 + gt, 48 + Lt, 48 + Yt), kt += gt.toString() + Lt.toString() + Yt.toString(), Nt -= 3
-           }
-           if (2 === Nt) {
-             if ((Dt = tt.readBits(7)) >= 100) throw new Error("Invalid numeric value above 99");
-             gt = Math.floor(Dt / 10), Lt = Dt % 10, Bt.push(48 + gt, 48 + Lt), kt += gt.toString() + Lt.toString()
-           } else if (1 === Nt) {
-             var Dt;
-             if ((Dt = tt.readBits(4)) >= 10) throw new Error("Invalid numeric value above 9");
-             Bt.push(48 + Dt), kt += Dt.toString()
-           }
- ... (11 more removed lines; see GitHub link above)
+     function mZ(ZZ, fZ) {
+       return null === RZ(ZZ, fZ).pack
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L646-L656` → after: `L211-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L211-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L211-L217) · [Before (L646-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L646-L656)

```diff
-         function Dt(tt, rt) {
-           for (var Bt = [], kt = "", St = [9, 11, 13][rt], Nt = tt.readBits(St); Nt >= 2;) {
-             var gt = tt.readBits(11),
-               Lt = Math.floor(gt / 45),
-               Dt = gt % 45;
-             Bt.push(Yt[Lt].charCodeAt(0), Yt[Dt].charCodeAt(0)), kt += Yt[Lt] + Yt[Dt], Nt -= 2
-           }
-           return 1 === Nt && (Lt = tt.readBits(6), Bt.push(Yt[Lt].charCodeAt(0)), kt += Yt[Lt]), {
-             bytes: Bt,
-             text: kt
-           }
+     function lZ(ZZ, fZ) {
+       var QZ, aZ;
+       if ("gloves" === fZ) {
+         var sZ, GZ;
+         const fZ = TZ(ZZ);
+         return null !== (sZ = null === fZ ? null : null === (GZ = (0, rZ.k)(fZ)) || void 0 === GZ ? void 0 : GZ.cosmetics) && void 0 !== sZ ? sZ : {
+           hands: FZ
```

#### 17. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L659-L673` → after: `L229-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L229-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L229-L266) · [Before (L659-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L659-L673)

```diff
-         function dt(tt, rt) {
-           for (var Bt = [], kt = "", St = [8, 16, 16][rt], Nt = tt.readBits(St), gt = 0; gt < Nt; gt++) {
-             var Lt = tt.readBits(8);
-             Bt.push(Lt)
-           }
-           try {
-             kt += decodeURIComponent(Bt.map((function(tt) {
-               return "%" + ("0" + tt.toString(16)).substr(-2)
-             })).join(""))
-           } catch (Yt) {}
-           return {
-             bytes: Bt,
-             text: kt
-           }
-         }
+     function xZ(ZZ) {
+       var fZ;
+       let {
+         prizes: QZ,
+         piece: aZ,
+         className: GZ,
+         onOpen: yZ
+       } = ZZ;
+       const {
+         t: rZ
+       } = (0, pZ.J)(), {
+         pack: NZ,
+         cut: gZ
+       } = RZ(QZ, aZ), IZ = "gloves" === aZ ? function(ZZ) {
+         var fZ, QZ;
+         const aZ = TZ(ZZ);
+ ... (22 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L675-L9416` → after: `L268-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L268-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L268-L281) · [Before (L675-L9416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L675-L9416)

```diff
-         function xt(tt, rt) {
-           for (var Bt = [], kt = "", St = [8, 10, 12][rt], Nt = tt.readBits(St), Lt = 0; Lt < Nt; Lt++) {
-             var Yt = tt.readBits(13),
-               Dt = Math.floor(Yt / 192) << 8 | Yt % 192;
-             Dt += Dt < 7936 ? 33088 : 49472, Bt.push(Dt >> 8, 255 & Dt), kt += String.fromCharCode(gt.shiftJISTable[Dt])
-           }
-           return {
-             bytes: Bt,
-             text: kt
-           }
-         }
-         rt.decode = function(tt, rt) {
-           for (var Bt, gt, Yt, nt, Ut = new Nt.BitStream(tt), Mt = rt <= 9 ? 0 : rt <= 26 ? 1 : 2, it = {
-               text: "",
-               bytes: [],
-               chunks: [],
- ... (8726 more removed lines; see GitHub link above)
+     function wZ(ZZ, fZ) {
+       const {
+         topPack: QZ,
+         restPack: aZ
+       } = ZZ, sZ = TZ(ZZ);
+       return (0, GZ.useMemo)((() => ({
+         cosmetics: lZ({
+           topPack: QZ,
+           restPack: aZ,
+           hyperPack: sZ
+         }, fZ),
+         emote: null
+       })), [QZ, aZ, sZ, fZ])
+     }
```

#### 19. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9418-L9500` → after: `L283-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L283-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L283-L356) · [Before (L9418-L9500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9418-L9500)

```diff
-         function St(tt, rt, Bt, kt) {
-           var St = tt.x - rt.x + Bt.x - kt.x,
-             Nt = tt.y - rt.y + Bt.y - kt.y;
-           if (0 === St && 0 === Nt) return {
-             a11: rt.x - tt.x,
-             a12: rt.y - tt.y,
-             a13: 0,
-             a21: Bt.x - rt.x,
-             a22: Bt.y - rt.y,
-             a23: 0,
-             a31: tt.x,
-             a32: tt.y,
-             a33: 1
-           };
-           var gt = rt.x - Bt.x,
-             Lt = kt.x - Bt.x,
- ... (67 more removed lines; see GitHub link above)
+     function jZ(ZZ) {
+       let {
+         prizes: fZ,
+         piece: QZ,
+         name: aZ
+       } = ZZ;
+       const sZ = wZ(fZ, QZ);
+       return (0, JZ.jsx)("div", {
+         className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
+         role: "img",
+         "aria-label": aZ,
+         children: (0, JZ.jsx)(tZ.c, {
+           outfit: sZ,
+           fallback: (0, JZ.jsx)(xZ, {
+             prizes: fZ,
+             piece: QZ,
+ ... (58 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9502-L9509` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L358-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L358-L360) · [Before (L9502-L9509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9502-L9509)

```diff
-         }
-       }, function(tt, rt, Bt) {
-         Object.defineProperty(rt, "__esModule", {
-           value: !0
-         });
-         var kt = function(tt, rt) {
-           return Math.sqrt(Math.pow(rt.x - tt.x, 2) + Math.pow(rt.y - tt.y, 2))
-         };
+         }, fZ)))
+       })
+     }
```

#### 21. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9511-L9513` → after: `L362-L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L362-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L362-L474) · [Before (L9511-L9513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9511-L9513)

```diff
-         function St(tt) {
-           return tt.reduce((function(tt, rt) {
-             return tt + rt
+     function Qf(ZZ) {
+       let {
+         team: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, pZ.J)();
+       return (0, JZ.jsxs)("span", {
+         className: sZ()("TeamRaceBadge", kZ(fZ)),
+         children: [(0, JZ.jsx)(KZ.d, {
+           name: "award"
+         }), QZ("teamRace:profileBadge")]
+       })
+     }
+ 
+     function af(ZZ, fZ) {
+ ... (97 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9515` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L476-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L476-L478) · [Before (L9515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9515)

```diff
-         }
+         })]
+       })
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9517-L9538` → after: `L480-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L480-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L480-L521) · [Before (L9517-L9538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9517-L9538)

```diff
-         function Nt(tt, rt, Bt, St) {
-           var Nt, gt, Lt, Yt, Dt = [{
-               x: Math.floor(tt.x),
-               y: Math.floor(tt.y)
-             }],
-             dt = Math.abs(rt.y - tt.y) > Math.abs(rt.x - tt.x);
-           dt ? (Nt = Math.floor(tt.y), gt = Math.floor(tt.x), Lt = Math.floor(rt.y), Yt = Math.floor(rt.x)) : (Nt = Math.floor(tt.x), gt = Math.floor(tt.y), Lt = Math.floor(rt.x), Yt = Math.floor(rt.y));
-           for (var xt = Math.abs(Lt - Nt), nt = Math.abs(Yt - gt), Ut = Math.floor(-xt / 2), Mt = Nt < Lt ? 1 : -1, it = gt < Yt ? 1 : -1, Wt = !0, ft = Nt, Kt = gt; ft !== Lt + Mt; ft += Mt) {
-             var Zt = dt ? Kt : ft,
-               Xt = dt ? ft : Kt;
-             if (Bt.get(Zt, Xt) !== Wt && (Wt = !Wt, Dt.push({
-                 x: Zt,
-                 y: Xt
-               }), Dt.length === St + 1)) break;
-             if ((Ut += nt) > 0) {
-               if (Kt === Yt) break;
- ... (6 more removed lines; see GitHub link above)
+     function Nf(ZZ) {
+       let {
+         prizes: fZ,
+         piece: QZ,
+         title: aZ,
+         own: GZ = !1,
+         className: yZ,
+         onOpen: rZ
+       } = ZZ;
+       const {
+         t: NZ
+       } = (0, pZ.J)(), gZ = sf(NZ, fZ, QZ);
+       return (0, JZ.jsxs)("button", {
+         type: "button",
+         className: sZ()("TeamRaceTier", `TeamRaceTier-${QZ}`, yZ, {
+           TeamRaceTierOwn: GZ
+ ... (26 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9540-L9550` → after: `L523-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L523-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L523-L550) · [Before (L9540-L9550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9540-L9550)

```diff
-         function gt(tt, rt, Bt, kt) {
-           var St, gt = rt.y - tt.y,
-             Lt = rt.x - tt.x,
-             Yt = Nt(tt, rt, Bt, Math.ceil(kt / 2)),
-             Dt = Nt(tt, {
-               x: tt.x - Lt,
-               y: tt.y - gt
-             }, Bt, Math.ceil(kt / 2)),
-             dt = Yt.shift() + Dt.shift() - 1;
-           return (St = Dt.concat(dt)).concat.apply(St, Yt)
-         }
+     function gf(ZZ) {
+       var fZ;
+       let {
+         race: QZ,
+         close: aZ
+       } = ZZ;
+       (0, AZ.usePurchasesAllowed)(), (0, SZ.i)();
+       const sZ = null !== (fZ = QZ.hyperBonus) && void 0 !== fZ ? fZ : null;
+       return null === sZ || cZ(QZ) ? null : sZ.subscribed ? (0, JZ.jsx)("div", {
+         className: "TeamRaceHyperLine",
+         children: (0, JZ.jsx)(pf, {
+           labelKey: "teamRace:hyperYours",
+           gems: sZ.dailySuperGems
+         })
+       }) : (0, WZ.h)() && (0, AZ.subscriptionsSold)() ? (0, JZ.jsx)(LZ.b, {
+         className: "HyperRankOneOff TeamRaceHyperLine",
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9552-L9561` → after: `L552-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L552-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L552-L570) · [Before (L9552-L9561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9552-L9561)

```diff
-         function Lt(tt, rt) {
-           var Bt = St(tt) / St(rt),
-             kt = 0;
-           return rt.forEach((function(rt, St) {
-             kt += Math.pow(tt[St] - rt * Bt, 2)
-           })), {
-             averageSize: Bt,
-             error: kt
-           }
-         }
+     function If(ZZ) {
+       let {
+         prizes: fZ,
+         openPrize: QZ
+       } = ZZ;
+       const {
+         t: aZ
+       } = (0, pZ.J)();
+       return (0, JZ.jsx)(Nf, {
+         prizes: fZ,
+         piece: "gloves",
+         title: aZ("teamRace:hyperPiece"),
+         className: "TeamRaceHyperPiece",
+         onOpen: QZ
+       })
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9563-L9590` → after: `L572-L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L572-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L572-L640) · [Before (L9563-L9590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9563-L9590)

```diff
-         function Yt(tt, rt, Bt) {
-           try {
-             var kt = gt(tt, {
-                 x: -1,
-                 y: tt.y
-               }, Bt, rt.length),
-               St = gt(tt, {
-                 x: tt.x,
-                 y: -1
-               }, Bt, rt.length),
-               Nt = gt(tt, {
-                 x: Math.max(0, tt.x - tt.y) - 1,
-                 y: Math.max(0, tt.y - tt.x) - 1
-               }, Bt, rt.length),
-               Yt = gt(tt, {
-                 x: Math.min(Bt.width, tt.x + tt.y) + 1,
- ... (12 more removed lines; see GitHub link above)
+     function uf(ZZ) {
+       let {
+         race: fZ,
+         team: QZ,
+         piece: aZ,
+         back: GZ
+       } = ZZ;
+       const {
+         t: yZ
+       } = (0, pZ.J)(), rZ = fZ.prizes[QZ], NZ = UZ(yZ, QZ), gZ = wZ(rZ, aZ), IZ = (0, MZ.h)(rZ), CZ = aZ === (IZ ? "skin" : "boots");
+       return (0, JZ.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
+         children: [(0, JZ.jsx)(qZ.d, {
+           children: sf(yZ, rZ, aZ)
+         }), (0, JZ.jsxs)("div", {
+           className: "TeamRacePrizeDetailStage",
+ ... (53 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9593-L9600` → after: `L650-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L650-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L650-L672) · [Before (L9593-L9600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9593-L9600)

```diff
-         function Dt(tt, rt) {
-           for (var Bt = Math.round(rt.x); tt.get(Bt, Math.round(rt.y));) Bt--;
-           for (var kt = Math.round(rt.x); tt.get(kt, Math.round(rt.y));) kt++;
-           for (var St = (Bt + kt) / 2, Nt = Math.round(rt.y); tt.get(Math.round(St), Nt);) Nt--;
-           for (var gt = Math.round(rt.y); tt.get(Math.round(St), gt);) gt++;
-           return {
-             x: St,
-             y: (Nt + gt) / 2
+     function zf(ZZ) {
+       let {
+         race: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, pZ.J)(), {
+         team: aZ,
+         place: sZ,
+         prizeCutoff: GZ,
+         superGems: yZ
+       } = fZ.own, rZ = UZ(QZ, aZ);
+       if (null !== fZ.result) return null;
+       if (yZ > 0 && "rest" !== yf(fZ, sZ) || null === GZ) return null;
+       const NZ = Math.max(GZ - yZ + 1, 1);
+       return (0, JZ.jsx)("span", {
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9602` → after: `L674-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L674-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L674-L678) · [Before (L9602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9602)

```diff
-         }
+         })
+       })
+     }
+     const hf = -1,
+       of = ["gold", "silver", "bronze"];
```

#### 29. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9604-L9622` → after: `L680-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L680-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L680-L716) · [Before (L9604-L9622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9604-L9622)

```diff
-         function dt(tt, rt, Bt, Nt, Lt) {
-           var Dt, dt, xt;
-           try {
-             Dt = function(tt, rt, Bt, Nt) {
-               var Lt = (St(gt(tt, Bt, Nt, 5)) / 7 + St(gt(tt, rt, Nt, 5)) / 7 + St(gt(Bt, tt, Nt, 5)) / 7 + St(gt(rt, tt, Nt, 5)) / 7) / 4;
-               if (Lt < 1) throw new Error("Invalid module size");
-               var Yt = Math.round(kt(tt, rt) / Lt),
-                 Dt = Math.round(kt(tt, Bt) / Lt),
-                 dt = Math.floor((Yt + Dt) / 2) + 7;
-               switch (dt % 4) {
-                 case 0:
-                   dt++;
-                   break;
-                 case 2:
-                   dt--
-               }
- ... (3 more removed lines; see GitHub link above)
+     function nf(ZZ) {
+       let {
+         race: fZ,
+         team: QZ,
+         row: aZ,
+         rowKey: GZ,
+         open: yZ,
+         toggle: rZ,
+         openPrize: NZ,
+         rowRef: gZ
+       } = ZZ;
+       const {
+         t: IZ
+       } = (0, pZ.J)(), {
+         place: CZ,
+         superGems: vZ,
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9636-L9758` → after: `L719-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L719-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L719-L751) · [Before (L9636-L9758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9636-L9758)

```diff
-             ft = rt.map((function(rt) {
-               var Bt = (rt.top.startX + rt.top.endX + rt.bottom.startX + rt.bottom.endX) / 4,
-                 Nt = (rt.top.y + rt.bottom.y + 1) / 2;
-               if (tt.get(Math.floor(Bt), Math.floor(Nt))) {
-                 var gt = [rt.top.endX - rt.top.startX, rt.bottom.endX - rt.bottom.startX, rt.bottom.y - rt.top.y + 1];
-                 return St(gt), {
-                   x: Bt,
-                   y: Nt,
-                   score: Yt({
-                     x: Math.floor(Bt),
-                     y: Math.floor(Nt)
-                   }, [1, 1, 1], tt) + kt({
-                     x: Bt,
-                     y: Nt
-                   }, Wt)
-                 }
- ... (107 more removed lines; see GitHub link above)
+             showLocation: !1,
+             opensProfileCard: !oZ
+           })
+         }), (0, JZ.jsx)(dZ.f, {
+           className: "SeasonGiftingRowGems SmallTextBold",
+           amount: vZ
+         })]
+       });
+       return (0, JZ.jsxs)("li", {
+         ref: gZ,
+         className: sZ()("TeamRaceRow", {
+           TeamRaceRowOpen: yZ,
+           TeamRaceRowBadgePlace: "top" === zZ,
+           TeamRaceRowLastBadgePlace: CZ === fZ.topPlaces
+         }),
+         children: [oZ ? (0, JZ.jsx)("button", {
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9760-L9793` → after: `L753-L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L753-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L753-L850) · [Before (L9760-L9793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9760-L9793)

```diff
-           })).filter((function(tt) {
-             return !!tt
-           })).sort((function(tt, rt) {
-             return tt.score - rt.score
-           }));
-           if (0 === nt.length) return null;
-           var Ut = function(tt, rt, Bt) {
-               var St, Nt, gt, Lt, Yt, Dt, dt, xt = kt(tt, rt),
-                 nt = kt(rt, Bt),
-                 Ut = kt(tt, Bt);
-               return nt >= xt && nt >= Ut ? (Yt = (St = [rt, tt, Bt])[0], Dt = St[1], dt = St[2]) : Ut >= nt && Ut >= xt ? (Yt = (Nt = [tt, rt, Bt])[0], Dt = Nt[1], dt = Nt[2]) : (Yt = (gt = [tt, Bt, rt])[0], Dt = gt[1], dt = gt[2]), (dt.x - Dt.x) * (Yt.y - Dt.y) - (dt.y - Dt.y)  … [truncated]
-                 bottomLeft: Yt,
-                 topLeft: Dt,
-                 topRight: dt
-               }
-             }(nt[0].points[0], nt[0].points[1], nt[0].points[2]),
- ... (18 more removed lines; see GitHub link above)
+           }), (0, JZ.jsxs)("div", {
+             className: "TeamRaceRowPrizeText",
+             children: [(0, JZ.jsx)("span", {
+               className: "TeamRaceRowPrizeName SmallTextBold",
+               children: sf(IZ, nZ, cZ)
+             }), "top" === zZ && (0, JZ.jsxs)("span", {
+               className: "TeamRaceRowPrizeBadge SmallTextBold",
+               children: [(0, JZ.jsx)(KZ.d, {
+                 name: "award"
+               }), " ", IZ("teamRace:profileBadge")]
+             }), (0, JZ.jsxs)("span", {
+               className: "TeamRaceRowPrizeWho",
+               children: ["rest" === zZ && IZ("teamRace:bootsGoTo", {
+                 team: bZ
+               }), "rest" !== zZ && "skin" === cZ && IZ("teamRace:skinGoesTo", {
+                 team: bZ,
+ ... (82 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9795-L9797` → after: `L852-L928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L852-L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L852-L928) · [Before (L9795-L9797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9795-L9797)

```diff
-             topRight: {
-               x: Mt.x,
-               y: Mt.y
+             rowKey: ZZ.place,
+             open: gZ === ZZ.place,
+             toggle: qZ,
+             openPrize: NZ,
+             rowRef: ZZ.isOwn ? cZ : void 0
+           }, ZZ.place)))
+         }), oZ && (0, JZ.jsxs)("div", {
+           className: "TeamRaceOwnStanding",
+           children: [(0, JZ.jsx)("ol", {
+             className: "SeasonGiftingRows TeamRaceOwnRows",
+             children: (0, JZ.jsx)(nf, {
+               race: fZ,
+               team: vZ,
+               row: {
+                 place: fZ.own.place,
+                 superGems: fZ.own.superGems,
+ ... (61 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9799-L9807` → after: `L930-L1067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L930-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L930-L1067) · [Before (L9799-L9807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9799-L9807)

```diff
-           });
-           var Zt = Dt(tt, Mt),
-             Xt = Dt(tt, it),
-             Qt = Dt(tt, Wt),
-             wt = dt(tt, Nt, Zt, Xt, Qt);
-           return wt && Kt.push({
-             alignmentPattern: {
-               x: wt.alignmentPattern.x,
-               y: wt.alignmentPattern.y
+           }))
+         }), (0, JZ.jsx)("div", {
+           className: "SeasonGifting TeamRaceLists",
+           children: fZ.teams.map(((ZZ, aZ) => (0, JZ.jsx)("div", {
+             className: sZ()("TeamRaceListSlot", {
+               TeamRaceListShown: ZZ.team === yZ
+             }),
+             children: (0, JZ.jsx)(Jf, {
+               race: fZ,
+               teamState: ZZ,
+               share: uZ[aZ],
+               lists: QZ,
+               shown: ZZ.team === yZ,
+               openPrize: gZ,
+               openKey: IZ[ZZ.team],
+               setOpenKey: KZ,
+ ... (122 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9809-L9811` → after: `L1069-L1185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1069-L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L1069-L1185) · [Before (L9809-L9811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9809-L9811)

```diff
-             bottomLeft: {
-               x: Qt.x,
-               y: Qt.y
+             children: aZ("teamRace:letsGo")
+           })
+         })]
+       })
+     }
+ 
+     function tf(ZZ) {
+       let {
+         race: fZ,
+         close: QZ,
+         from: aZ
+       } = ZZ;
+       const {
+         t: sZ
+       } = (0, pZ.J)();
+       return (0, JZ.jsxs)(uZ.U, {
+ ... (101 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9813-L9815` → after: `L1187-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1187-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L1187-L1191) · [Before (L9813-L9815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9813-L9815)

```diff
-             topLeft: {
-               x: Xt.x,
-               y: Xt.y
+             onClick: () => {
+               QZ(), (0, vZ.t)({
+                 mode: "self",
+                 source: "teamRace"
+               })
```

#### 36. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9817-L9819` → after: `L1193-L1344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1193-L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L1193-L1344) · [Before (L9817-L9819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9817-L9819)

```diff
-             topRight: {
-               x: Zt.x,
-               y: Zt.y
+             children: aZ("teamRace:openStore")
+           })
+         }), (0, JZ.jsx)(gf, {
+           race: sZ,
+           close: QZ
+         })]
+       })
+     }
+ 
+     function Uf(ZZ) {
+       let {
+         race: fZ,
+         result: QZ,
+         className: aZ
+       } = ZZ;
+       const {
+ ... (136 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9821-L9822` → after: `L1346-L1462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1346-L1462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L1346-L1462) · [Before (L9821-L9822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9821-L9822)

```diff
-             dimension: wt.dimension
-           }), 0 === Kt.length ? null : Kt
+             children: yZ(null !== LZ ? "teamRace:wearIt" : "general:ok")
+           })]
+         })]
+       })
+     }
+   },
+   39528: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       soundManager: () => zZ,
+       soundVolumes: () => uZ
+     });
+     var aZ = QZ(13968),
+       sZ = QZ(8451),
+       GZ = QZ(13962),
+       pZ = QZ(39533),
+       yZ = QZ(39577),
+ ... (101 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9824-L9825` → after: `L1464-L1477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1464-L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/282.js#L1464-L1477) · [Before (L9824-L9825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/282.js#L9824-L9825)

```diff
-       }]).default
-     }, tt.exports = rt()
+         return sZ
+       }
+       makeSound(ZZ, fZ) {
+         (0, KZ.c)(fZ);
+         const QZ = new qZ(fZ, NZ.e.get("soundVolume"));
+         return ZZ[fZ] = QZ, QZ
+       }
+       freeSoundsAfterGame() {
+         (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L50` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4-L9825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/283.js#L4-L9825) · [Before (L4-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/283.js#L4-L50)

```diff
-   39191: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       coreDevTools: () => St,
-       devTools: () => Nt
-     });
-     var kt = Bt(1590);
-     const St = {
-       tools: Bt(39197).b,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
- ... (31 more removed lines; see GitHub link above)
+   39583: function(ZZ) {
+     var fZ;
+     "undefined" !== typeof self && self, fZ = function() {
+       return function(ZZ) {
+         var fZ = {};
+ 
+         function QZ(aZ) {
+           if (fZ[aZ]) return fZ[aZ].exports;
+           var sZ = fZ[aZ] = {
+             i: aZ,
+             l: !1,
+             exports: {}
+           };
+           return ZZ[aZ].call(sZ.exports, sZ, sZ.exports, QZ), sZ.l = !0, sZ.exports
+         }
+         return QZ.m = ZZ, QZ.c = fZ, QZ.d = function(ZZ, fZ, aZ) {
+ ... (9806 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [283, 284];
+ export const ids = [284];
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L10` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/284.js#L4-L10)

```diff
-   39197: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => kt
-     });
-     const kt = new Set(["chunkBorders"])
-   },
-   39191: (tt, rt, Bt) => {
+   39653: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L15` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/284.js#L9) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/284.js#L15)

```diff
-     var kt = Bt(1590);
+     var aZ = QZ(1614);
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L17` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/284.js#L11) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/284.js#L17)

```diff
-       tools: Bt(39197).b,
+       tools: QZ(39658).c,
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L36` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/284.js#L30) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/284.js#L36)

```diff
-         this.host = null !== tt && void 0 !== tt ? tt : St
+         this.host = null !== ZZ && void 0 !== ZZ ? ZZ : sZ
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L54` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/284.js#L48) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/284.js#L54)

```diff
-     (0, kt.jb)((() => {
+     (0, aZ.ib)((() => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [285];
+ export const ids = [284, 285];
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   39206: (tt, rt, Bt) => {
+   39658: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8-L51` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L8-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/285.js#L8-L28) · [Before (L8-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/285.js#L8-L51)

```diff
-     var kt = Bt(69),
-       St = Bt(39221),
-       Nt = Bt(13),
-       gt = Bt(1452),
-       Lt = Bt(4825),
-       Yt = Bt(7387),
-       Dt = Bt(1908),
-       dt = Bt(2923),
-       xt = Bt(1912),
-       nt = Bt(4354),
-       Ut = Bt(1902),
-       Mt = Bt(1577),
-       it = Bt(2241),
-       Wt = Bt(2939),
-       ft = Bt(2976),
-       Kt = Bt(1366),
- ... (28 more removed lines; see GitHub link above)
+     const aZ = new Set(["chunkBorders"])
+   },
+   39653: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       coreDevTools: () => sZ,
+       devTools: () => GZ
+     });
+     var aZ = QZ(1614);
+     const sZ = {
+       tools: QZ(39658).c,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L53-L65` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L30-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/285.js#L30-L33) · [Before (L53-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/285.js#L53-L65)

```diff
-       try {
-         St = await tt(wt.h, {
-           code: Bt,
-           trafficCode: kt
-         })
-       } catch (gt) {
-         return gt instanceof Zt.c && 435 === gt.httpCode && gt.errorMessageForUser === wt.i ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", gt), {
-           ok: !1,
-           reason: "failed"
-         })
+     };
+     const GZ = new class {
+       constructor() {
+         this.host = sZ
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L67-L198` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/285.js#L35-L36) · [Before (L67-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/285.js#L67-L198)

```diff
-       const Nt = function(tt) {
-         if ("object" !== typeof tt || null === tt) return null;
-         const rt = tt;
-         if (!0 === rt.ok) {
-           if ("number" !== typeof rt.gems || "number" !== typeof rt.balance) return null;
-           const tt = {
-             ok: !0,
-             gems: rt.gems,
-             balance: rt.balance
-           };
-           return !0 === rt.alreadyRedeemed ? {
-             ...tt,
-             alreadyRedeemed: !0
-           } : tt
-         }
-         if (!1 !== rt.ok || "string" !== typeof rt.reason) return null;
- ... (116 more removed lines; see GitHub link above)
+       setHost(ZZ) {
+         this.host = null !== ZZ && void 0 !== ZZ ? ZZ : sZ
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L200-L298` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/285.js#L38-L39) · [Before (L200-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/285.js#L200-L298)

```diff
-       const Br = zt && (0, bt.jsx)("div", {
-           className: ("notYetRedeemable" === zt.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
-           children: (0, ct.e)(wt, zt)
-         }),
-         kr = (0, bt.jsx)(Wt.e, {
-           disabled: At,
-           onClick: () => {
-             lt(null), Jt({
-               kind: "enter"
-             })
-           },
-           children: wt("giftCardRedeem:changeCode")
-         });
-       if ("done" === ut.kind) return (0, bt.jsxs)("div", {
-         className: "GiftCardRedeemStep GiftCardRedeemDone",
-         children: [(0, bt.jsx)(Dt.e, {
- ... (83 more removed lines; see GitHub link above)
+       supports(ZZ) {
+         return this.host.tools.has(ZZ)
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L300-L397` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/285.js#L41-L42) · [Before (L300-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/285.js#L300-L397)

```diff
-       const Sr = null !== Rt && Rt !== ot,
-         Nr = () => {
-           Sr && (lt(null), Jt({
-             kind: "confirm"
-           }))
-         };
-       return (0, bt.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         "data-replay-mask-input": !0,
-         children: [(0, bt.jsx)(Mt.e, {
-           children: wt("giftCardRedeem:title")
-         }), (0, bt.jsx)(it.e, {
-           className: "GiftCardRedeemInput",
-           domRef: It,
-           defaultValue: Vt,
-           placeholderText: wt("giftCardRedeem:codePlaceholder"),
- ... (82 more removed lines; see GitHub link above)
+       downloadScene(ZZ, fZ) {
+         return this.host.downloadScene(ZZ, fZ)
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L399-L446` → after: `L44-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L44-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/285.js#L44-L56) · [Before (L399-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/285.js#L399-L446)

```diff
-     }
- 
-     function Lt(tt) {
-       return "invalid" === tt.reason || "notYetRedeemable" === tt.reason
-     }
-   },
-   39210: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => St,
-       h: () => kt,
-       i: () => Nt,
-       j: () => Lt,
-       l: () => gt
-     });
-     const kt = "/index/gift-cards/redeem",
-       St = "/index/gift-cards/purchased",
- ... (32 more removed lines; see GitHub link above)
+       setAmbientLightIntensity(ZZ) {
+         return this.host.setAmbientLightIntensity(ZZ)
+       }
+       capturePhoto(ZZ, fZ, QZ) {
+         return this.host.capturePhoto(ZZ, fZ, QZ)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
+       }
+     };
+     (0, aZ.ib)((() => {
+       GZ.setHost(sZ)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L4-L6)

```diff
-   42783: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       default: () => Or
+   39671: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => EZ
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L8-L27` → after: `L8-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L8-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L8-L116) · [Before (L8-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L8-L27)

```diff
-     Bt(42788);
-     var kt = Bt(2066),
-       St = Bt(1452),
-       Nt = Bt(5359),
-       gt = Bt(6293),
-       Lt = Bt(7472),
-       Yt = Bt(1977),
-       Dt = Bt(39443),
-       dt = Bt(1540),
-       xt = (Bt(5167), Bt(69)),
-       nt = Bt(1313),
-       Ut = Bt.n(nt),
-       Mt = Bt(5174),
-       it = Bt(5187),
-       Wt = Bt(1902),
-       ft = Bt(6920),
- ... (4 more removed lines; see GitHub link above)
+     var aZ = QZ(74),
+       sZ = QZ(39688),
+       GZ = QZ(20),
+       pZ = QZ(1509),
+       yZ = QZ(4988),
+       rZ = QZ(7652),
+       NZ = QZ(1918),
+       gZ = QZ(2994),
+       IZ = QZ(1923),
+       CZ = QZ(4513),
+       KZ = QZ(1909),
+       vZ = QZ(1599),
+       uZ = QZ(2253),
+       qZ = QZ(3012),
+       zZ = QZ(3040),
+       hZ = QZ(1422),
+ ... (93 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L31-L44` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L120-L121) · [Before (L31-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L31-L44)

```diff
-         close: rt,
-         children: Bt
-       } = tt;
-       return (0, Zt.createPortal)((0, Qt.jsx)(Xt.b, {
-         close: rt,
-         body: Bt
-       }), document.body)
-     }
- 
-     function ht(tt) {
-       let {
-         title: rt,
-         close: Bt,
-         onContinue: kt
+         initialCode: fZ,
+         onSpend: QZ
```
