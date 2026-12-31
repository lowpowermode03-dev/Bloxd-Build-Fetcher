# Changed — Bundle Modifications Report (Part 005 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `5 / 210` (**354** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (327 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 306. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3511` → after: `L26286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26286) · [Before (L3511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3511)

```diff
-     };
+     }
```

#### 307. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3514` → after: `L26289-L26300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26289-L26300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26289-L26300) · [Before (L3514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3514)

```diff
-       return (0, kD.isMobile)() && "function" === typeof navigator.vibrate
+       var UU;
+       let pU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU,
+         aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       hU + DU.length === 0 && (vU = !1);
+       const EU = {
+         fps: pU,
+         costAware: null !== (UU = aU.costAware) && void 0 !== UU && UU
+       };
+       return EU.costAware && !DU.some(ZU) && (bU = []), DU.push(EU), () => {
+         const UU = DU.indexOf(EU);
+         UU >= 0 && DU.splice(UU, 1)
+       }
```

#### 308. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3516-L3518` → after: `L26302-L26330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26302-L26330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26302-L26330) · [Before (L3516-L3518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3516-L3518)

```diff
-     const nD = new class {
-       constructor(DD) {
-         this.deps = DD, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+ 
+     function fU(UU) {
+       UU && !AU && (AU = !0, nU = performance.now())
+     }
+ 
+     function WU() {
+       return nU
+     }
+ 
+     function qU(UU) {
+       MU = UU
+     }
+ 
+     function lU() {
+       return MU
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 309. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3520-L3535` → after: `L26332-L26373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26332-L26373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26332-L26373) · [Before (L3520-L3535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3520-L3535)

```diff
-       play(DD, ED) {
-         var aD;
-         if (!this.deps.enabled()) return;
-         const cD = TD[DD],
-           mD = null !== ED && void 0 !== ED ? ED : cD.pattern;
-         if (null === mD) return void console.warn("No vibration pattern for", DD);
-         const kD = this.deps.now();
-         kD - this.lastAnyAt < 40 && cD.priority < this.playingPriority || kD - (null !== (aD = this.lastAt.get(DD)) && void 0 !== aD ? aD : -1 / 0) < cD.minGapMs || kD < this.playingUntil && cD.priority < this.playingPriority || (this.lastAt.set(DD, kD), this.lastAnyAt = kD, this … [truncated]
-       }
-     }({
-       vibrate: DD => {
-         navigator.vibrate([...DD])
-       },
-       now: () => performance.now(),
-       enabled: () => vD() && cD.d.get("isTouchScreen") && cD.d.get("clientEscMenuOptions").vibration && !(0, mD.f)()
-     })
+       return KU = UU, !0
+     }
+ 
+     function IU(UU, pU) {
+       return Math.max(1e3 / UU, dU * pU)
+     }
+ 
+     function ZU(UU) {
+       return UU.costAware
+     }
+ 
+     function xU() {
+       return 0 === hU && DU.length > 0 && DU.every(ZU)
+     }
+ 
+     function zU() {
+ ... (26 more added lines; see GitHub link above)
```

#### 310. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3537` → after: `L26375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26375) · [Before (L3537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3537)

```diff
-   8836: (DD, ED, aD) => {
+   8923: (UU, pU, aU) => {
```

#### 311. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3549-L3552` → after: `L26387-L26390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26387-L26390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26387-L26390) · [Before (L3549-L3552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3549-L3552)

```diff
-         textureOverrides: null !== (ED = DD.textureOverrides) && void 0 !== ED ? ED : {},
-         modelOverrides: null !== (aD = DD.modelOverrides) && void 0 !== aD ? aD : {},
-         skyBoxes: null !== (cD = DD.skyBoxes) && void 0 !== cD ? cD : {},
-         customCss: null !== (mD = DD.customCss) && void 0 !== mD ? mD : {
+         textureOverrides: null !== (pU = UU.textureOverrides) && void 0 !== pU ? pU : {},
+         modelOverrides: null !== (aU = UU.modelOverrides) && void 0 !== aU ? aU : {},
+         skyBoxes: null !== (EU = UU.skyBoxes) && void 0 !== EU ? EU : {},
+         customCss: null !== (cU = UU.customCss) && void 0 !== cU ? cU : {
```

#### 312. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3556` → after: `L26394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26394) · [Before (L3556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3556)

```diff
-         animations: null !== (kD = DD.animations) && void 0 !== kD ? kD : {}
+         animations: null !== (XU = UU.animations) && void 0 !== XU ? XU : {}
```

#### 313. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3569-L3570` → after: `L26407-L26408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26407-L26408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26407-L26408) · [Before (L3569-L3570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3569-L3570)

```diff
-       e: () => mD,
-       h: () => cD
+       d: () => cU,
+       g: () => EU
```

#### 314. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3573` → after: `L26411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26411) · [Before (L3573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3573)

```diff
-   8829: (DD, ED, aD) => {
+   8919: (UU, pU, aU) => {
```

#### 315. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3575-L3576` → after: `L26413-L26414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26413-L26414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26413-L26414) · [Before (L3575-L3576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3575-L3576)

```diff
-       e: () => TD,
-       i: () => vD
+       d: () => dU,
+       f: () => HU
```

#### 316. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3578-L3579` → after: `L26416-L26417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26416-L26417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26416-L26417) · [Before (L3578-L3579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3578-L3579)

```diff
-     var cD = aD(3196),
-       mD = aD(8836);
+     var EU = aU(3255),
+       cU = aU(8923);
```

#### 317. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3584` → after: `L26422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26422) · [Before (L3584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3584)

```diff
-         pack: DD.metaData.id === cD.d ? null : DD
+         pack: UU.metaData.id === EU.e ? null : UU
```

#### 318. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3589` → after: `L26427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26427) · [Before (L3589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3589)

```diff
-       return !(null === kD || !(0, mD.h)(kD.pack, DD)) && (kD = null, !0)
+       return !(null === XU || !(0, cU.g)(XU.pack, UU)) && (XU = null, !0)
```

#### 319. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3592-L3594` → after: `L26430-L26432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26430-L26432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26430-L26432) · [Before (L3592-L3594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3592-L3594)

```diff
-   13670: (DD, ED, aD) => {
-     function cD(DD, ED) {
-       return !DD.hidden && (ED || !DD.isRewardedAd)
+   43643: (UU, pU, aU) => {
+     function EU(UU) {
+       return UU.includes("Leaf Bed")
```

#### 320. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3598` → after: `L26436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26436) · [Before (L3598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3598)

```diff
-       return "object" === typeof DD ? DD.option : DD
+       return / Bed(?: Head)?(?:\||$)/.test(UU) && !EU(UU)
```

#### 321. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3601-L3608` → after: `L26439-L26440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26439-L26440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26439-L26440) · [Before (L3601-L3608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3601-L3608)

```diff
-     function kD(DD, ED) {
-       var aD;
-       if ("dropdown" === (null === (aD = DD.userInput) || void 0 === aD ? void 0 : aD.type) && "object" === typeof DD.userInput.dropdownOptions[0]) {
-         for (const aD of DD.userInput.dropdownOptions)
-           if (mD(aD) === ED) return "object" === typeof aD ? aD.cost : DD.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", DD, "input:", ED)
-       }
-       return DD.cost
+     function XU(UU) {
+       return UU.includes(" Strongbed")
```

#### 322. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3611-L3614` → after: `L26443-L26444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26443-L26444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26443-L26444) · [Before (L3611-L3614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3611-L3614)

```diff
-     function TD(DD, ED, aD) {
-       var cD;
-       const mD = null !== (cD = aD.excludedPlayers) && void 0 !== cD ? cD : [ED];
-       return DD.filter((DD => !mD.includes(DD)))
+     function dU(UU) {
+       return EU(UU) || cU(UU) || XU(UU)
```

#### 323. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3617` → after: `L26447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26447) · [Before (L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3617)

```diff
-       d: () => kD,
+       b: () => dU,
```

#### 324. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3619-L3620` → after: `L26449-L26450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26449-L26450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26449-L26450) · [Before (L3619-L3620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3619-L3620)

```diff
-       i: () => TD,
-       m: () => cD
+       g: () => XU,
+       h: () => cU
```

#### 325. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3623` → after: `L26453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26453) · [Before (L3623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3623)

```diff
-   40113: (DD, ED, aD) => {
+   43639: (UU, pU, aU) => {
```

#### 326. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3625` → after: `L26455-L26497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26455-L26497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26455-L26497) · [Before (L3625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3625)

```diff
-       e: () => cD,
+       d: () => HU
+     });
+     var EU = aU(43643),
+       cU = aU(10610);
+     let XU = null;
+ 
+     function dU() {
+       if (null !== XU) return XU;
+       const UU = [],
+         pU = [],
+         aU = [],
+         dU = [];
+       for (const XU of Object.keys(cU.p))(0, EU.e)(XU) ? UU.push(XU) : (0, EU.h)(XU) && pU.push(XU), (0, EU.g)(XU) && aU.push(XU), (XU.includes(" Bed Head") || XU.includes(" Strongbed Head")) && dU.push(XU);
+       return XU = {
+         leafBeds: UU,
+         woolBeds: pU,
+ ... (27 more added lines; see GitHub link above)
```

#### 327. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3631` → after: `L26503-L26524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26503-L26524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/108.js#L26503-L26524) · [Before (L3631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/108.js#L3631)

```diff
-   40016: () => {}
+   40279: () => {},
+   15034: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
+   },
+   23252: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
+   },
+   25203: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
+   },
+   25208: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
+   },
+   25214: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
+   },
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L2)

```diff
- export const ids = [109];
+ export const ids = [109, 290, 299];
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L4` → after: `L4-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L4-L50) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L4)

```diff
-   11273: (DD, ED, aD) => {
+   40443: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => dU
+     });
+     var EU = aU(76);
+     const cU = 2e3,
+       XU = 10;
+ 
+     function dU(UU) {
+       let {
+         waiting: pU,
+         store: aU,
+         data: dU,
+         arrived: HU,
+         onArrived: sU,
+         onGaveUp: hU
+ ... (31 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L6` → after: `L52-L20790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L52-L20790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L52-L20790) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L6)

```diff
-       AdinPlaySdkAdaptor: () => HD
+       EverythingMenu: () => cC
+     });
+     var EU = aU(76),
+       cU = aU(89),
+       XU = aU(1482),
+       dU = aU(1235),
+       HU = aU(5093),
+       sU = aU(106),
+       hU = aU(1609),
+       DU = aU(2760),
+       vU = aU(7757),
+       AU = aU(1952),
+       nU = aU(28),
+       MU = aU(1428),
+       KU = aU(1436),
+       VU = aU(2010),
+ ... (20723 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L8-L13` → after: `L20792-L20972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR20792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L20792-L20972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L20792-L20972) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L8-L13)

```diff
-     var cD = aD(1809),
-       mD = aD(130),
-       kD = aD(1497),
-       TD = aD(887),
-       vD = aD(6422),
-       nD = aD(6431);
+     const EU = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (165 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L16-L32` → after: `L20975-L21001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR20975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L20975-L21001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L20975-L21001) · [Before (L16-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L16-L32)

```diff
-       let ED = 0;
-       DD("addEventListener", 2, ((DD, aD) => {
-         if (!aD) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === DD.gdprApplies && (0, vD.noteNoGdprChoiceComing)();
-         const cD = function(DD) {
-           const ED = "useractioncomplete" === DD.eventStatus || "tcloaded" === DD.eventStatus && !!DD.tcString;
-           return DD.gdprApplies && ED ? nD.e.every((ED => !0 === DD.purpose.consents[ED])) : null
-         }(DD);
-         if (null === cD) return;
-         const mD = ++ED;
-         if (!cD) return void(0, vD.updateAnalyticsConsent)(!1);
-         const kD = window.__tcfapi;
-         kD ? kD("getNonIABVendorConsents", 2, ((DD, aD) => {
-           var cD;
-           mD === ED && (0, vD.updateAnalyticsConsent)(aD && !0 === (null === (cD = DD.nonIabVendorConsents) || void 0 === cD ? void 0 : cD[5]))
-         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
- ... (1 more removed lines; see GitHub link above)
+       let pU, aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof UU) {
+         if (!Number.isFinite(UU)) return "0";
+         if (Math.abs(UU) < 100) {
+           const pU = UU < 0 ? "-" : "",
+             aU = Math.abs(UU);
+           return aU >= 10 ? `${pU}${aU.toFixed(1).replace(/\.0$/,"")}` : `${pU}${aU.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         pU = BigInt(Math.floor(UU))
+       } else pU = UU;
+       const cU = pU < 0n ? -pU : pU,
+         XU = pU < 0n ? "-" : "",
+         dU = cU.toString();
+       if (dU.length <= aU) return `${XU}${dU}`;
+       const HU = 3 * Math.floor((dU.length - 1) / 3);
+       if (HU < 3) return `${XU}${dU}`;
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L34-L36` → after: `L21003-L21017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21003-L21017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21003-L21017) · [Before (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L34-L36)

```diff
-     var ID = aD(875),
-       uD = aD(6734),
-       yD = aD(2057);
+     const XU = EU.map((UU => {
+       let {
+         threshold: pU,
+         suffix: aU
+       } = UU;
+       return {
+         threshold: Number(pU),
+         suffix: aU
+       }
+     })).filter((UU => {
+       let {
+         threshold: pU
+       } = UU;
+       return Number.isFinite(pU)
+     }));
```

#### 7. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L39-L42` → after: `L21020-L21032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21020-L21032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21020-L21032) · [Before (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L39-L42)

```diff
-       const ED = Array.isArray(DD) ? DD.flat(2)[0] : void 0;
-       if ("string" !== typeof ED) return "";
-       const aD = ED.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
-       return ID.s.test(aD) ? aD : ""
+       const pU = Math.abs(UU),
+         aU = UU < 0 ? "-" : "";
+       for (const {
+           threshold: EU,
+           suffix: cU
+         }
+         of XU)
+         if (pU >= EU) {
+           const UU = pU / EU;
+           if (UU >= 1e3) return `${aU}${pU.toExponential(2).replace("e+","e")}`;
+           let XU;
+           return XU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${aU}${XU}${cU}`
+         } return `${aU}${pU}`
```

#### 8. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L46` → after: `L21042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21042) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L46)

```diff
-       return "number" === typeof DD && Number.isSafeInteger(DD) && DD >= 0 ? DD : 0
+       return [Math.max(EU.f.maxChunkHorizAddDistance, UU[0]), Math.max(EU.f.maxChunkVertAddDistance, UU[1])]
```

#### 9. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L50-L57` → after: `L21062-L21063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21062-L21063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21062-L21063) · [Before (L50-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L50-L57)

```diff
-       var ED, aD, cD;
-       const mD = "string" === typeof DD ? DD : "",
-         kD = "" === mD ? null : null !== (ED = null === (aD = document.getElementById(mD)) || void 0 === aD ? void 0 : aD.closest(`[${uD.h}]`)) && void 0 !== ED ? ED : null,
-         TD = null !== (cD = null === kD || void 0 === kD ? void 0 : kD.getAttribute(uD.h)) && void 0 !== cD ? cD : "";
-       return {
-         placement: ID.t.test(TD) ? TD : "",
-         adUnit: ((null === kD || void 0 === kD ? void 0 : kD.id) || mD).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, ID.Ab)
-       }
+       var pU;
+       return !HU.has(UU) && !sU.test(UU) && (null === (pU = (0, dU.c)(cU.i, UU)) || void 0 === pU ? void 0 : pU.name) === UU
```

#### 10. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L59-L82` → after: `L21065-L21067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21065-L21067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21065-L21067) · [Before (L59-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L59-L82)

```diff
-     class jD {
-       constructor() {
-         this.counts = new Map
-       }
-       add(DD) {
-         const ED = JSON.stringify(DD),
-           aD = this.counts.get(ED);
-         void 0 === aD ? (this.counts.set(ED, {
-           count: DD,
-           ads: 1
-         }), this.counts.size >= 20 && this.send()) : aD.ads = Math.min(aD.ads + 1, ID.xb)
-       }
-       send() {
-         for (const {
-             count: DD,
-             ads: ED
- ... (8 more removed lines; see GitHub link above)
+ 
+     function vU(UU) {
+       return hU.has(UU)
```

#### 11. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L84-L98` → after: `L21069-L21071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21069-L21071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21069-L21071) · [Before (L84-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L84-L98)

```diff
-     class VD {
-       constructor() {
-         this.domains = new WeakMap
-       }
-       requested(DD) {
-         const ED = null === DD || void 0 === DD ? void 0 : DD.slot;
-         var aD;
-         "object" === typeof ED && null !== ED && this.domains.set(ED, SD(null === (aD = ED.getTargeting) || void 0 === aD ? void 0 : aD.call(ED, "hb_adomain")))
-       }
-       rendered(DD) {
-         var ED;
-         if ("object" !== typeof DD || null === DD) return "";
-         const aD = this.domains.get(DD);
-         return this.domains.delete(DD), null !== aD && void 0 !== aD ? aD : SD(null === (ED = DD.getTargeting) || void 0 === ED ? void 0 : ED.call(DD, "hb_adomain"))
-       }
+ 
+     function AU(UU) {
+       return DU(UU) || vU(UU)
```

#### 12. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L101-L108` → after: `L21075-L21076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21075-L21076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21075-L21076) · [Before (L101-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L101-L108)

```diff
-     function eD(DD, ED) {
-       return aD => {
-         try {
-           ED(aD)
-         } catch (cD) {
-           console.error(`AD: couldn't count ${DD}`, cD)
-         }
-       }
+     function MU(UU) {
+       return nU.includes(UU)
```

#### 13. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L112-L158` → after: `L21081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21081) · [Before (L112-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L112-L158)

```diff
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       const ED = new jD,
-         aD = new VD;
-       let cD = !1;
-       const mD = eD("a GPT request", (DD => {
-           aD.requested(DD)
-         })),
-         kD = eD("a GPT render", (DD => {
-           cD || function(DD, ED, aD) {
-             var cD, mD;
-             !1 === (null === aD || void 0 === aD ? void 0 : aD.isEmpty) && DD.add({
-               ...FD(null === (cD = aD.slot) || void 0 === cD || null === (mD = cD.getSlotElementId) || void 0 === mD ? void 0 : mD.call(cD)),
-               source: "gpt",
-               advertiserDomain: ED.rendered(aD.slot),
-               gptAdvertiserId: CD(aD.advertiserId),
-               gptOrderId: CD(aD.campaignId)
- ... (31 more removed lines; see GitHub link above)
+       return null === KU && (cU.h.finish(), KU = Object.keys(cU.i).filter(DU).sort(((UU, pU) => Number(void 0 === cU.i[UU].type) - Number(void 0 === cU.i[pU].type)))), KU
```

#### 14. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L165-L306` → after: `L21084-L21086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21084-L21086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21084-L21086) · [Before (L165-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L165-L306)

```diff
-     function PD() {
-       const DD = document.getElementById(WD.i);
-       if (null === DD) return () => {};
-       let ED = !1,
-         aD = null;
-       const cD = () => {
-           if (ED) return;
-           ! function(DD) {
-             const ED = DD.ownerDocument.defaultView;
-             if (null === ED) return;
-             const aD = (DD, cD) => {
-               const mD = cD * (0, wD.g)(DD, ED),
-                 kD = mD < wD.i;
-               kD !== DD.hasAttribute(AD) && (kD ? DD.setAttribute(AD, "") : DD.removeAttribute(AD));
-               for (const ED of DD.children) aD(ED, mD)
-             };
- ... (126 more removed lines; see GitHub link above)
+     function bU(UU) {
+       var pU, aU;
+       return ("GrayscaleArmour" === (null === (pU = (0, dU.c)(cU.i, UU)) || void 0 === pU ? void 0 : pU.type) || Object.hasOwn(XU.b, UU)) && null !== (aU = (0, XU.c)(UU)) && void 0 !== aU ? aU : null
```

#### 15. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L309` → after: `L21089-L21106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21089-L21106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21089-L21106) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L309)

```diff
-   8312: (DD, ED, aD) => {
+   10591: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => EU,
+       f: () => cU
+     });
+     const EU = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       cU = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10752: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => cU,
+       d: () => XU
+     });
+     var EU = aU(10663);
+     const cU = "Air",
+       XU = new EU.d(cU, 0, "", (0, EU.o)(""))
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L316` → after: `L21168-L21169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21168-L21169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21168-L21169) · [Before (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L316)

```diff
-       t: () => jD
+       s: () => hU,
+       u: () => vU
```

#### 17. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L318-L325` → after: `L21171-L21178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21171-L21178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21171-L21178) · [Before (L318-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L318-L325)

```diff
-     var cD = aD(8321);
-     const mD = "preroll",
-       kD = "data-preroll-waiting",
-       TD = 1e4,
-       vD = /click the play icon/i,
-       nD = 200;
-     let sD = 0,
-       ID = null;
+     var EU = aU(40310);
+     const cU = "/v1/part",
+       XU = "/v1/finish",
+       dU = "/v1/release",
+       HU = "/v1/relay",
+       sU = EU.b,
+       hU = 6e4,
+       DU = 15e3;
```

#### 18. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L327-L331` → after: `L21180-L21181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21180-L21181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21180-L21181) · [Before (L327-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L327-L331)

```diff
-     function uD() {
-       return {
-         waiting: sD > 0,
-         newest: ID
-       }
+     function vU(UU) {
+       return Math.ceil(UU / 16384 * 1e3)
```

#### 19. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L334-L341` → after: `L21194-L21195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21194-L21195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21194-L21195) · [Before (L334-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L334-L341)

```diff
-     function yD() {
-       const DD = document.getElementById(mD);
-       return null === DD ? null : SD(DD).filter(CD).map((DD => ({
-         width: DD.clientWidth,
-         height: DD.clientHeight,
-         state: DD.ended ? "ended" : FD(DD) ? "playing" : "paused",
-         playedS: DD.currentTime
-       })))
+     function cU(UU, pU) {
+       return !UU.hidden && (pU || !UU.isRewardedAd)
```

#### 20. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L345-L351` → after: `L21199-L21207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21199-L21207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21199-L21207) · [Before (L345-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L345-L351)

```diff
-       const ED = [...DD.querySelectorAll("video")];
-       for (const aD of DD.querySelectorAll("iframe")) {
-         let DD = null;
-         try {
-           DD = aD.contentDocument
-         } catch {}
-         null !== DD && ED.push(...SD(DD))
+       return "object" === typeof UU ? UU.option : UU
+     }
+ 
+     function dU(UU, pU) {
+       var aU;
+       if ("dropdown" === (null === (aU = UU.userInput) || void 0 === aU ? void 0 : aU.type) && "object" === typeof UU.userInput.dropdownOptions[0]) {
+         for (const aU of UU.userInput.dropdownOptions)
+           if (XU(aU) === pU) return "object" === typeof aU ? aU.cost : UU.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", UU, "input:", pU)
```

#### 21. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L353` → after: `L21209-L21215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21209-L21215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21209-L21215) · [Before (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L353)

```diff
-       return ED
+       return UU.cost
+     }
+ 
+     function HU(UU, pU, aU) {
+       var EU;
+       const cU = null !== (EU = aU.excludedPlayers) && void 0 !== EU ? EU : [pU];
+       return UU.filter((UU => !cU.includes(UU)))
```

#### 22. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L357` → after: `L21221-L21226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21221-L21226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21221-L21226) · [Before (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L357)

```diff
-       return DD.clientWidth > 1 && DD.clientHeight > 1
+       return UU.length <= hU && sU.test(UU)
+     }
+ 
+     function vU(UU, pU) {
+       var aU, cU, XU, dU;
+       return "number" === (null === (aU = UU.userInput) || void 0 === aU ? void 0 : aU.type) && "string" === typeof pU && (!("" !== pU && pU !== UU.userInput.initialValue && !DU(pU)) || "creator" === (null === (cU = UU.smp) || void 0 === cU ? void 0 : cU.kind) && null !== (XU = n … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L361` → after: `L21240-L21241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21240-L21241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21240-L21241) · [Before (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L361)

```diff
-       return !DD.paused && DD.currentTime > 0
+       const pU = UU.indexOf(EU);
+       return -1 === pU ? null : [UU.slice(0, pU), UU.slice(pU + 1)]
```

#### 24. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L363-L365` → after: `L21243-L21261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21243-L21261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21243-L21261) · [Before (L363-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L363-L365)

```diff
-     const jD = 6e4,
-       VD = 1e3,
-       eD = 5e3;
+     const XU = "*";
+ 
+     function dU(UU, pU) {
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
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L368-L472` → after: `L21264-L21272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21264-L21272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21264-L21272) · [Before (L368-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L368-L472)

```diff
-       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TD,
-         aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jD;
-       const uD = document.getElementById(mD);
-       if (null === uD) return DD(!0), () => {};
-       const yD = {
-         opened: null,
-         shown: null
-       };
-       ID = yD;
-       let bD = !1;
-       const WD = DD => {
-         bD || (bD = !0, yD.opened = {
-           why: DD,
-           at: performance.now()
-         }, clearTimeout(xD), sD--, 0 === sD && uD.removeAttribute(kD))
-       };
- ... (89 more removed lines; see GitHub link above)
+       for (const {
+           threshold: pU,
+           suffix: aU
+         }
+         of HU)
+         if (UU >= pU) {
+           const EU = UU / pU;
+           return EU >= 100 ? `${Math.floor(EU)}${aU}` : EU >= 10 ? `${EU.toFixed(1).replace(/\.0$/,"")}${aU}` : `${EU.toFixed(2).replace(/\.?0+$/,"")}${aU}`
+         } return String(UU)
```

#### 26. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L475` → after: `L21275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21275) · [Before (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L475)

```diff
-   8321: (DD, ED, aD) => {
+   40382: (UU, pU, aU) => {
```

#### 27. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L478-L479` → after: `L21278-L21296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21278-L21296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21278-L21296) · [Before (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L478-L479)

```diff
-       g: () => kD,
-       i: () => cD
+       g: () => cU
+     });
+     const EU = "bedwarsQuickBuy",
+       cU = ["damage", "protection", "generator"]
+   },
+   40279: () => {},
+   40485: () => {},
+   8907: (UU, pU, aU) => {
+     aU.d(pU, {
+       B: () => nU,
+       d: () => HU,
+       e: () => dU,
+       i: () => EU,
+       k: () => VU,
+       l: () => AU,
+       m: () => cU,
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L481-L482` → after: `L21298-L21344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21298-L21344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21298-L21344) · [Before (L481-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L481-L482)

```diff
-     const cD = .05,
-       mD = .25;
+     const EU = 5;
+ 
+     function cU(UU) {
+       return UU === EU
+     }
+ 
+     function XU(UU) {
+       return [...UU.features]
+     }
+     const dU = 262144,
+       HU = 256,
+       sU = 256;
+ 
+     function hU(UU) {
+       if (0 === UU.length) return "The pack has no .wgsl files.";
+       if (UU.length > HU) return `The pack has more than ${HU} .wgsl files.`;
+ ... (31 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L485-L486` → after: `L21347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21347) · [Before (L485-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L485-L486)

```diff
-       const aD = Number.parseFloat(ED.getComputedStyle(DD).opacity);
-       return Number.isNaN(aD) ? 1 : aD
+       return UU < pU ? -1 : UU > pU ? 1 : 0
```

#### 30. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L489-L492` → after: `L21350-L21356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21350-L21356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21350-L21356) · [Before (L489-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L489-L492)

```diff
-     function TD(DD, ED, aD) {
-       let cD = 1,
-         mD = DD;
-       for (; null !== mD;) cD *= kD(mD, aD), mD = mD === ED ? null : mD.parentElement;
+     function nU(UU) {
+       const pU = new TextEncoder;
+       let aU = 0;
+       for (const {
+           source: EU
+         }
+         of UU) aU += pU.encode(EU).byteLength;
```

#### 31. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L497-L504` → after: `L21361-L21464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21361-L21464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/109.js#L21361-L21464) · [Before (L497-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/109.js#L497-L504)

```diff
-       const ED = DD.ownerDocument.defaultView;
-       if (null === ED) return !1;
-       const aD = ED.innerWidth * ED.innerHeight * mD;
-       for (const mD of DD.querySelectorAll("iframe")) {
-         var kD;
-         if (!(mD.clientWidth * mD.clientHeight < aD || !1 === (null === (kD = mD.checkVisibility) || void 0 === kD ? void 0 : kD.call(mD, {
-             visibilityProperty: !0
-           }))) && TD(mD, DD, ED) >= cD) return !0
+       if (!UU.toLowerCase().endsWith(".wgsl")) return `${UU} isn't a .wgsl file.`;
+       if (UU.length > sU) return `A file path is over ${sU} characters.`;
+       if (UU.includes("\\") || /[\u0000-\u001f]/.test(UU)) return `${UU} isn't a valid file path.`;
+       return UU.split("/").some((UU => "" === UU || "." === UU || ".." === UU)) ? `${UU} isn't a valid file path.` : null
+     }
+     const KU = /^(.*)\[rot\[([1-4])$/;
+ 
+     function VU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const EU = new Map;
+       pU.forEach(((UU, pU) => {
+         let {
+           numAnimStates: aU,
+           animStartIdx: cU
+         } = UU;
+         for (let XU = 1; XU < aU; XU++) EU.set(cU + XU - 1, pU)
+ ... (88 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 1. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L4-L6) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L4-L9)

```diff
-   8409: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => ID,
-       c: () => sD,
-       e: () => CD,
-       i: () => uD
+   11418: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       AdinPlaySdkAdaptor: () => NU
```

#### 2. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11-L31` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L8-L13) · [Before (L11-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L11-L31)

```diff
-     var cD = aD(7633),
-       mD = aD(8373),
-       kD = aD(5132);
-     const TD = [{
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
- ... (5 more removed lines; see GitHub link above)
+     var EU = aU(1840),
+       cU = aU(130),
+       XU = aU(1531),
+       dU = aU(956),
+       HU = aU(6545),
+       sU = aU(6547);
```

#### 3. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L34-L68` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L16-L17) · [Before (L34-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L34-L68)

```diff
-       var ED, aD;
-       return null !== (ED = null === (aD = nD(DD)) || void 0 === aD ? void 0 : aD.id) && void 0 !== ED ? ED : null
-     }
- 
-     function ID(DD) {
-       const ED = DD.getBoundingClientRect(),
-         aD = function(DD) {
-           var ED;
-           const aD = nD(DD),
-             cD = null === (ED = DD.parentElement) || void 0 === ED ? void 0 : ED.style;
-           return aD && cD ? {
-             x: parseFloat(cD.getPropertyValue(aD.x)) || 0,
-             y: parseFloat(cD.getPropertyValue(aD.y)) || 0
-           } : {
-             x: 0,
-             y: 0
- ... (19 more removed lines; see GitHub link above)
+       const pU = "useractioncomplete" === UU.eventStatus || "tcloaded" === UU.eventStatus && !!UU.tcString;
+       return UU.gdprApplies && pU ? sU.b.every((pU => !0 === UU.purpose.consents[pU])) : null
```

#### 4. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L72-L97` → after: `L21-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L21-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L21-L30) · [Before (L72-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L72-L97)

```diff
-       return Math.abs(DD) < 1 ? 0 : Math.round(DD)
-     }
- 
-     function CD(DD) {
-       var ED, aD;
-       let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(DD) {
-         var ED;
-         const aD = DD.defaultView;
-         if (!aD || !DD.body) return null;
-         let cD = FD.get(DD);
-         null !== (ED = cD) && void 0 !== ED && ED.isConnected || (cD = DD.createElement("div"), cD.setAttribute("aria-hidden", "true"), cD.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibilit … [truncated]
-         const mD = cD.getBoundingClientRect();
-         if (mD.width <= 0 || mD.height <= 0) return null;
-         return {
-           top: mD.top,
-           right: aD.innerWidth - mD.right,
- ... (10 more removed lines; see GitHub link above)
+       let pU = 0;
+       UU("addEventListener", 2, ((UU, aU) => {
+         if (!aU) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === UU.gdprApplies && (0, HU.noteNoGdprChoiceComing)();
+         const EU = hU(UU);
+         if (null === EU) return;
+         const cU = ++pU;
+         if (!EU) return void(0, HU.updateAnalyticsConsent)(!1);
+         const XU = window.__tcfapi;
+         XU ? XU("getNonIABVendorConsents", 2, ((UU, aU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L99-L166` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L32-L34) · [Before (L99-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L99-L166)

```diff
-           const cD = nD.querySelector(ED.key),
-             mD = cD ? ID(cD) : null;
-           return {
-             vars: ED,
-             was: null !== (aD = null === mD || void 0 === mD ? void 0 : mD.move) && void 0 !== aD ? aD : {
-               x: 0,
-               y: 0
-             },
-             box: mD && mD.width > 0 && mD.height > 0 ? mD : null,
-             placed: yD(DD.documentElement, ED.id),
-             ownMove: uD(DD.documentElement, ED.id)
-           }
-         })),
-         [eD, bD] = VD,
-         WD = eD.box && bD.box && !eD.ownMove && !bD.ownMove && (eD.placed || bD.placed) && eD.box.left < bD.box.right && bD.box.left < eD.box.right ? (0, mD.T)([eD.box, bD.box]) : null;
-       for (const {
- ... (52 more removed lines; see GitHub link above)
+           cU === pU && (0, HU.updateAnalyticsConsent)(aU && !0 === (null === (EU = UU.nonIabVendorConsents) || void 0 === EU ? void 0 : EU[5]))
+         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L169-L185` → after: `L37-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L37-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L37-L44) · [Before (L169-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L169-L185)

```diff
-     function sD(DD) {
-       let {
-         left: ED,
-         right: aD,
-         height: cD,
-         rowTop: TD,
-         besideBottom: vD,
-         obstacles: nD
-       } = DD;
-       const sD = nD.filter((DD => DD.left < aD + mD && DD.right > ED - mD));
-       let ID = vD;
-       for (let mD = 0; mD <= sD.length; mD++) {
-         const DD = sD.filter((DD => DD.top < ID + kD && DD.bottom > ID - cD - kD));
-         if (0 === DD.length) break;
-         ID = Math.min(...DD.map((DD => DD.top))) - kD
-       }
- ... (1 more removed lines; see GitHub link above)
+     function vU() {
+       if (window.__tcfapi) return void DU(window.__tcfapi);
+       let UU = 0;
+       const pU = window.setInterval((() => {
+         UU++;
+         const aU = window.__tcfapi;
+         aU ? (window.clearInterval(pU), DU(aU)) : UU >= 150 && window.clearInterval(pU)
+       }), 200)
```

#### 7. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L189-L196` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L51-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L51-L54) · [Before (L189-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L189-L196)

```diff
-       let {
-         start: ED,
-         end: aD,
-         width: cD,
-         zoneRight: kD
-       } = DD;
-       const TD = Math.max(0, Math.floor(aD - ED - cD));
-       return null === kD ? 0 : Math.min(TD, Math.max(0, Math.ceil(kD + mD - ED)))
+       const pU = Array.isArray(UU) ? UU.flat(2)[0] : void 0;
+       if ("string" !== typeof pU) return "";
+       const aU = pU.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
+       return AU.t.test(aU) ? aU : ""
```

#### 8. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L200-L205` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L58) · [Before (L200-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L200-L205)

```diff
-       var ED;
-       const aD = DD.querySelector(".JoystickZone"),
-         cD = null === aD || void 0 === aD ? void 0 : aD.getBoundingClientRect();
-       if (!aD || !cD || 0 === cD.width) return null;
-       const mD = null === (ED = aD.parentElement) || void 0 === ED ? void 0 : ED.getBoundingClientRect();
-       return mD && mD.width > 0 ? Math.min(cD.right, mD.left + mD.width * yD) : cD.right
+       return "number" === typeof UU && Number.isSafeInteger(UU) && UU >= 0 ? UU : 0
```

#### 9. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L210-L219` → after: `L62-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L62-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L62-L68) · [Before (L210-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L210-L219)

```diff
-       return Array.from(DD.children).filter((DD => !DD.classList.contains("HotBarRow")))
-     }
- 
-     function CD(DD, ED, aD, cD) {
-       let mD = DD;
-       for (let kD = 0; kD < ED.length; kD++) {
-         const DD = aD(mD),
-           kD = ED.filter((ED => ED.left < DD.right && ED.right > DD.left && ED.top < DD.bottom && ED.bottom > DD.top));
-         if (0 === kD.length) break;
-         mD = cD(Math.min(...kD.map((DD => DD.top))))
+       var pU, aU, EU;
+       const cU = "string" === typeof UU ? UU : "",
+         XU = "" === cU ? null : null !== (pU = null === (aU = document.getElementById(cU)) || void 0 === aU ? void 0 : aU.closest(`[${nU.h}]`)) && void 0 !== pU ? pU : null,
+         dU = null !== (EU = null === XU || void 0 === XU ? void 0 : XU.getAttribute(nU.h)) && void 0 !== EU ? EU : "";
+       return {
+         placement: AU.x.test(dU) ? dU : "",
+         adUnit: ((null === XU || void 0 === XU ? void 0 : XU.id) || cU).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, AU.rb)
```

#### 10. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L223-L249` → after: `L71-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L71-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L71-L73) · [Before (L223-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L223-L249)

```diff
- 
-     function FD(DD) {
-       return function(DD) {
-         const ED = [],
-           aD = (DD, cD) => {
-             const mD = DD.getBoundingClientRect();
-             if (mD.width > 0 && mD.height > 0) ED.push(DD);
-             else if (cD < 2)
-               for (const ED of Array.from(DD.children)) aD(ED, cD + 1)
-           };
-         for (const cD of DD) aD(cD, 0);
-         return ED
-       }(SD(DD).flatMap((DD => DD.classList.contains("AuraBarWrapper") ? [] : DD.classList.contains("BottomScreenStatBarList") ? Array.from(DD.children) : [DD]))).filter((DD => !DD.matches(jD)))
-     }
-     const jD = "[data-over-keys]",
-       VD = 8;
- ... (11 more removed lines; see GitHub link above)
+     class CU {
+       constructor() {
+         this.counts = new Map
```

#### 11. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L251-L269` → after: `L75-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L75-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L75-L81) · [Before (L251-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L251-L269)

```diff
-       const kD = Math.ceil(DD.bottom - mD);
-       return DD.top - kD < aD ? 0 : kD
-     }
- 
-     function bD(DD) {
-       const ED = DD.querySelector(".BottomMiddleElements"),
-         aD = ED ? Array.from(ED.querySelectorAll(jD)) : [];
-       if (0 === aD.length || DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const mD = Array.from(DD.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(cD.e).filter((DD => null !== DD));
-       for (const cD of aD) {
-         const DD = cD.getBoundingClientRect(),
-           ED = parseFloat(cD.style.getPropertyValue("--over-keys-lift")) || 0,
-           aD = DD.width > 0 ? eD({
-             left: DD.left,
-             top: DD.top + ED,
-             right: DD.right,
- ... (3 more removed lines; see GitHub link above)
+       add(UU) {
+         const pU = JSON.stringify(UU),
+           aU = this.counts.get(pU);
+         void 0 === aU ? (this.counts.set(pU, {
+           count: UU,
+           ads: 1
+         }), this.counts.size >= 20 && this.send()) : aU.ads = Math.min(aU.ads + 1, AU.qb)
```

#### 12. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L271-L349` → after: `L83-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L83-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L83-L86) · [Before (L271-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L271-L349)

```diff
-     }
- 
-     function WD(DD, ED) {
-       var aD;
-       const cD = null === (aD = DD.querySelector(":scope > .AuraBarWrapper")) || void 0 === aD ? void 0 : aD.getBoundingClientRect();
-       return (cD && cD.height > 0 ? cD.top : ED) - kD
-     }
-     const wD = ".BottomScreenMessage, [data-passing-over-row]";
- 
-     function MD(DD, ED, aD, cD, mD) {
-       const kD = DD => DD.map((DD => DD.getBoundingClientRect())),
-         TD = sD({
-           ...aD,
-           obstacles: kD(aD.obstacles.filter((DD => !DD.matches(wD))))
-         }),
-         vD = ED.ownerDocument.defaultView,
- ... (63 more removed lines; see GitHub link above)
+       send() {
+         for (const {
+             count: UU,
+             ads: pU
```

#### 13. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L351-L367` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L88-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L88-L91) · [Before (L351-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L351-L367)

```diff
-         }(CD, yD),
-         bD = nD.get(FD),
-         WD = {
-           shift: 0,
-           rise: null
-         };
-       let wD = 0;
-       if (eD) {
-         var MD;
-         const ED = VD.getBoundingClientRect(),
-           aD = eD.right - eD.left,
-           kD = eD.bottom - eD.top;
-         WD.shift = (0, cD.W)({
-           start: ED.left,
-           end: ED.right,
-           width: aD,
- ... (1 more removed lines; see GitHub link above)
+           of this.counts.values())(0, MU.reportClientAnalyticsEvent)({
+           type: "adAdvertiser",
+           ...UU,
+           count: pU
```

#### 14. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L369-L384` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L93) · [Before (L369-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L369-L384)

```diff
-         const nD = jD.getBoundingClientRect().top,
-           sD = (0, cD.q)(FD, nD),
-           uD = (0, cD.C)(FD).filter((DD => !DD.classList.contains("BottomScreenMessage"))),
-           SD = ED.left + WD.shift;
-         if (WD.rise = (0, cD.t)(vD, FD, {
-             left: SD,
-             right: SD + aD,
-             height: kD,
-             rowTop: nD,
-             besideBottom: sD,
-             obstacles: uD
-           }, `${Math.round(ED.left)}+${WD.shift}:${Math.round(aD)}x${Math.round(kD)}`, (null !== (MD = null === bD || void 0 === bD ? void 0 : bD.shift) && void 0 !== MD ? MD : 0) === WD.shift), (0, TD.i)(yD, "shop") || (0, TD.i)(yD, "bag")) {
-           const ED = ID * (0, mD.V)(DD),
-             aD = null !== WD.rise ? nD - WD.rise : nD - cD.f - (CD.classList.contains("NoAuraBar") ? 0 : ED);
-           wD = Math.round(nD - cD.f - ED - aD)
-         }
+         this.counts.clear()
```

#### 15. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L392-L495` → after: `L96-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L96-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L96-L98) · [Before (L392-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L392-L495)

```diff
-   },
-   8366: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => GD,
-       c: () => MD
-     });
-     var cD = aD(8373),
-       mD = aD(8377),
-       kD = aD(1450),
-       TD = aD(8402),
-       vD = aD(8409);
-     const nD = 6;
-     var sD = aD(8414);
-     const ID = 8,
-       uD = 10,
-       yD = 6.5;
- ... (88 more removed lines; see GitHub link above)
+     class rU {
+       constructor() {
+         this.domains = new WeakMap
```

#### 16. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L497-L515` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L100-L101) · [Before (L497-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L497-L515)

```diff
-     }
- 
-     function jD(DD, ED) {
-       return null === ED ? null : Math.min(ED, Math.max(0, Math.floor(DD.rowTop - DD.height)))
-     }
- 
-     function VD(DD, ED, aD, cD) {
-       var mD;
-       const kD = ED.right - Math.max(DD.width, bD);
-       return eD(DD, ED, aD, cD, null !== (mD = DD.keyFaces) && void 0 !== mD ? mD : [], TD.f, (aD => ({
-         left: kD,
-         top: aD - Math.max(DD.height, bD),
-         right: ED.right,
-         bottom: aD
-       })))
-     }
- ... (3 more removed lines; see GitHub link above)
+       requested(UU) {
+         const pU = null === UU || void 0 === UU ? void 0 : UU.slot;
```

#### 17. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L517-L596` → after: `L103-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L103-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L103-L110) · [Before (L517-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L517-L596)

```diff
-         const TD = aD - kD;
-         return null !== (mD = cD({
-           ...ED,
-           besideBottom: TD,
-           judge: !0
-         })) && void 0 !== mD ? mD : Math.ceil(DD.rowTop - TD)
-       }))
-     }
-     const bD = 36,
-       WD = new WeakMap,
-       wD = new WeakMap;
- 
-     function MD(DD) {
-       let {
-         inGame: ED = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
- ... (64 more removed lines; see GitHub link above)
+         "object" === typeof pU && null !== pU && this.domains.set(pU, KU(null === (aU = pU.getTargeting) || void 0 === aU ? void 0 : aU.call(pU, "hb_adomain")))
+       }
+       rendered(UU) {
+         var pU;
+         if ("object" !== typeof UU || null === UU) return "";
+         const aU = this.domains.get(UU);
+         return this.domains.delete(UU), null !== aU && void 0 !== aU ? aU : KU(null === (pU = UU.getTargeting) || void 0 === pU ? void 0 : pU.call(UU, "hb_adomain"))
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L600-L638` → after: `L114-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L114-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L114-L121) · [Before (L600-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L600-L638)

```diff
-       var cD;
-       WD.set(DD, aD), (null === ED || void 0 === ED ? void 0 : ED.overSlots) !== aD.overSlots && DD.classList.toggle("ShopOverSlots", aD.overSlots);
-       return (0, TD.O)(DD, ED, aD, {
-         shift: "--touch-shop-above-shift",
-         riseClass: "ShopAboveUp",
-         rise: "--touch-shop-above-rise"
-       }) || (null !== (cD = null === ED || void 0 === ED ? void 0 : ED.overSlots) && void 0 !== cD && cD) !== aD.overSlots
-     }
- 
-     function ND(DD) {
-       return Array.from(DD.querySelectorAll(GD)).flatMap((DD => {
-         const ED = DD.firstElementChild ? (0, mD.c)(DD) : null;
-         return ED && ED.right > ED.left && ED.bottom > ED.top ? [ED] : []
-       }))
-     }
-     const GD = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
- ... (23 more removed lines; see GitHub link above)
+       var EU, cU;
+       !1 === (null === aU || void 0 === aU ? void 0 : aU.isEmpty) && UU.add({
+         ...bU(null === (EU = aU.slot) || void 0 === EU || null === (cU = EU.getSlotElementId) || void 0 === cU ? void 0 : cU.call(EU)),
+         source: "gpt",
+         advertiserDomain: pU.rendered(aU.slot),
+         gptAdvertiserId: VU(aU.advertiserId),
+         gptOrderId: VU(aU.campaignId)
+       })
```

#### 19. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L644-L652` → after: `L125-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L125-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L125-L130) · [Before (L644-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L644-L652)

```diff
-       var aD;
-       const cD = `${ED.x},${ED.y}`;
-       if ((null !== (aD = uD.get(DD)) && void 0 !== aD ? aD : "0,0") !== cD) {
-         uD.set(DD, cD);
-         for (const [aD, mD] of [
-             [yD[0], 0 === ED.x ? "" : `${ED.x}px`],
-             [yD[1], 0 === ED.y ? "" : `${ED.y}px`],
-             [yD[2], "0,0" === cD ? "" : "1"]
-           ]) "" === mD ? DD.style.removeProperty(aD) : DD.style.setProperty(aD, mD)
+       return aU => {
+         try {
+           pU(aU)
+         } catch (EU) {
+           console.error(`AD: couldn't count ${UU}`, EU)
+         }
```

#### 20. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L662-L667` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L134-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L134-L144) · [Before (L662-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L662-L667)

```diff
-     function WD(DD) {
-       const {
-         classList: ED,
-         style: aD
-       } = DD, cD = ED.contains("Resting") || ED.contains("AutorunHome");
-       return [ED.contains("Resting"), cD, aD.display, aD.width, cD ? aD.transform : "" !== aD.transform].join("|")
+     function WU(UU, pU, aU) {
+       let EU = 0,
+         cU = null;
+       const XU = () => {
+         cU = null;
+         const dU = pU();
+         "function" === typeof(null === dU || void 0 === dU ? void 0 : dU.push) ? dU.push(aU): ++EU < 120 ? cU = setTimeout(XU, 1e3) : console.warn(`AD: no ${UU} to count ads from`)
+       };
+       return XU(), () => {
+         null !== cU && clearTimeout(cU)
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L670-L719` → after: `L147-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L147-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L147-L158) · [Before (L670-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L670-L719)

```diff
-     function wD(DD) {
-       var ED;
-       const aD = DD.documentElement.classList,
-         nD = DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         uD = null === nD || void 0 === nD ? void 0 : nD.closest(".BottomMiddleElements"),
-         yD = null !== uD && void 0 !== uD ? uD : DD.querySelector(".BottomMiddleElements"),
-         FD = DD.defaultView,
-         eD = (0, kD.i)(DD.documentElement, "shop"),
-         bD = (0, mD.w)(aD) && !eD;
-       if (!nD || !uD || !FD || !aD.contains("TouchHotbar") || eD || !bD && (!aD.contains("TouchHotbarKeysAbove") || !0 !== (null === (ED = FD.matchMedia) || void 0 === ED ? void 0 : ED.call(FD, TD.e).matches)) || "hidden" === getComputedStyle(nD).visibility) return void(yD && SD( … [truncated]
-         x: 0,
-         y: 0
-       }));
-       if (nD.closest(".InventoryOpen") || DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const WD = function(DD, ED) {
-         const aD = DD.querySelector(".JoystickZone .Joystick"),
- ... (34 more removed lines; see GitHub link above)
+     function qU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
+       const pU = new CU,
+         aU = new rU;
+       let EU = !1;
+       const cU = fU("a GPT request", (UU => {
+           aU.requested(UU)
+         })),
+         XU = fU("a GPT render", (UU => {
+           EU || TU(pU, aU, UU)
+         })),
+         dU = WU("googletag.cmd", (() => {
```

#### 22. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L721-L861` → after: `L160-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L160-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L160-L174) · [Before (L721-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L721-L861)

```diff
-           const DD = (null !== (uD = aD.querySelector(".JoystickBase")) && void 0 !== uD ? uD : aD).getBoundingClientRect();
-           return DD.width > 0 ? (0, cD.j)(DD) : null
-         }
-         const yD = parseFloat(aD.style.width);
-         if (!(yD > 0)) return null;
-         const SD = sD.left + .15 * ED.innerWidth,
-           CD = sD.top + .5 * ED.innerHeight;
-         return {
-           left: SD,
-           top: CD,
-           right: SD + yD,
-           bottom: CD + yD
-         }
-       }(DD, FD);
-       if ("hold" === WD) return;
-       SD(uD, {
- ... (125 more removed lines; see GitHub link above)
+           return null === (pU = UU.googletag) || void 0 === pU ? void 0 : pU.cmd
+         }), fU("GPT's events: no listeners", (() => {
+           var pU, aU, EU, dU;
+           const HU = null === (pU = UU.googletag) || void 0 === pU || null === (aU = pU.pubads) || void 0 === aU ? void 0 : aU.call(pU);
+           null === HU || void 0 === HU || null === (EU = HU.addEventListener) || void 0 === EU || EU.call(HU, "slotRequested", cU), null === HU || void 0 === HU || null === (dU = HU.addEventListener) || void 0 === dU || dU.call(HU, "slotRenderEnded", XU)
+         }))),
+         HU = setInterval((() => {
+           pU.send()
+         }), 3e5),
+         sU = (0, MU.onFlushingClientAnalyticsEvents)((() => {
+           pU.send()
+         }));
+       return () => {
+         EU || (EU = !0, dU(), clearInterval(HU), sU(), pU.send())
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L863` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L176-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L176-L179) · [Before (L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L863)

```diff
-     const [, FD, , jD] = uD.H, VD = new WeakMap;
+     var lU = aU(8453),
+       RU = aU(8458),
+       FU = aU(2439);
+     const PU = "data-preroll-unseen";
```

#### 24. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L866-L886` → after: `L182-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L182-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L182-L190) · [Before (L866-L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L866-L886)

```diff
-       var ED;
-       const aD = kD.c.isHeld(),
-         cD = (0, ID.w)(),
-         nD = null !== (ED = VD.get(cD)) && void 0 !== ED ? ED : new Map,
-         sD = function() {
-           const {
-             left: DD,
-             right: ED
-           } = mD.d.get("notchSize"), {
-             style: aD,
-             classList: cD
-           } = document.documentElement;
-           return [...(0, TD.h)(((DD, ED) => [DD, (0, vD.f)(DD, ED), (0, vD.k)(DD, ED)])), mD.d.get("isTouchScreen"), Math.min(DD, ED), Math.max(DD, ED), aD.getPropertyValue("--ui-size"), aD.getPropertyValue(jD), aD.getPropertyValue(FD), cD.contains(uD.n)].join("|")
-         }(),
-         eD = nD.get(sD);
-       if (void 0 !== eD && ("ends" !== eD.place || eD.join === DD)) return eD.place;
- ... (5 more removed lines; see GitHub link above)
+       const pU = UU.ownerDocument.defaultView;
+       if (null === pU) return;
+       const aU = (UU, EU) => {
+         const cU = EU * (0, RU.f)(UU, pU),
+           XU = cU < RU.g;
+         XU !== UU.hasAttribute(PU) && (XU ? UU.setAttribute(PU, "") : UU.removeAttribute(PU));
+         for (const pU of UU.children) aU(pU, cU)
+       };
+       aU(UU, 1)
```

#### 25. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L890-L900` → after: `L194-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L194-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L194-L196) · [Before (L890-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L890-L900)

```diff
-       const DD = (0, TD.k)(((DD, ED) => `${DD}:${(0,vD.f)(DD,ED)?"portrait":"landscape"}`)),
-         {
-           left: ED,
-           right: aD
-         } = (0, mD.n)(["notchSize"]).notchSize,
-         ID = (0, sD.l)(),
-         [yD, SD] = (0, cD.useState)((() => eD(ID))),
-         CD = (0, cD.useCallback)((() => {
-           kD.c.heldHudSize() || SD(eD(ID))
-         }), [ID]);
-       return (0, cD.useLayoutEffect)(CD, [CD, DD, ED, aD]), (0, nD.e)(uD.f, CD), (0, cD.useEffect)((() => kD.c.onRelease(CD)), [CD]), yD
+       if ((0, FU.e)()) return !0;
+       const UU = (0, FU.d)();
+       return null !== UU && performance.now() - UU.endedAt < 5e3
```

#### 26. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L917-L941` → after: `L199-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L199-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L199-L216) · [Before (L917-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L917-L941)

```diff
-     function ID(DD) {
-       const ED = DD.getBoundingClientRect();
-       return ED.width > 0 && ED.height > 0 ? (0, kD.j)(ED) : null
-     }
- 
-     function uD(DD) {
-       if (DD.classList.contains("TouchInventoryKey") && DD.classList.contains("Hidden")) return null;
-       const ED = DD.ownerDocument.documentElement.classList,
-         aD = DD.classList.contains("ShopKey") ? "HudHide-shop" : DD.classList.contains("BagKey") ? "HudHide-bag" : null;
-       return null !== aD && (ED.contains(aD) || ED.contains("HudHide-inventory")) ? null : ID(DD)
-     }
- 
-     function yD(DD) {
-       const ED = ID(DD),
-         aD = DD.firstElementChild;
-       if (null === ED) return null;
- ... (9 more removed lines; see GitHub link above)
+     function xU() {
+       const UU = document.getElementById(lU.j);
+       if (null === UU) return () => {};
+       let pU = !1,
+         aU = null;
+       const EU = () => {
+           if (pU) return;
+           IU(UU);
+           const cU = null !== UU.firstElementChild && ZU();
+           cU && null === aU ? aU = setInterval(EU, 250) : cU || null === aU || (clearInterval(aU), aU = null)
+         },
+         cU = new MutationObserver(EU);
+       return cU.observe(UU, {
+         subtree: !0,
+         childList: !0,
+         attributeFilter: ["style", "class"]
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L944-L961` → after: `L219-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L219-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L219-L230) · [Before (L944-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L944-L961)

```diff
-     const SD = `.TouchInventoryKey, .TouchSprintKey, ${TD.b}`;
- 
-     function CD(DD, ED) {
-       const aD = ED.map((ED => {
-         const aD = DD.ownerDocument.createElement("div");
-         return aD.className = `TouchSlotProbe TouchSlot${ED}`, {
-           slot: ED,
-           probe: aD
-         }
-       }));
-       DD.append(...aD.map((DD => {
-         let {
-           probe: ED
-         } = DD;
-         return ED
-       })));
- ... (2 more removed lines; see GitHub link above)
+     var zU = aU(871),
+       BU = aU(116);
+     const uU = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
+       YU = lU.r;
+     class NU extends EU.e {
+       constructor() {
+         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = uU, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
+       }
+       static async setup() {
+         return (0, dU.canonicaliseZonesWhenIdle)(uU), (0, HU.setUpGtag)({
+           tcfCmp: !0
+         }), xU(), await (0, XU.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"), vU(), qU(), "bloxd" === zU.siteUsed && (0, cU.e)() && "1" === BU.currentUrl.getSearchParam("hash") && aU.e(350).then((() => aU(44908))).then((UU => {
```

#### 28. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L963-L964` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L232) · [Before (L963-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L963-L964)

```diff
-             slot: ED,
-             probe: aD
+             startVenatusHashedEmailId: pU
```

#### 29. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L966-L1001` → after: `L234-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L234-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L234-L237) · [Before (L966-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L966-L1001)

```diff
-           return {
-             slot: ED,
-             face: ID(aD)
-           }
-         }));
-         if (cD.every((DD => {
-             let {
-               face: ED
-             } = DD;
-             return null === ED
-           }))) return null;
-         const mD = [...DD.querySelectorAll(":scope > .TouchKeyHit")].filter((DD => DD.classList.contains("BoostKey") || !ED.some((ED => DD.classList.contains(`TouchSlot${ED}`))))).map(yD),
-           TD = [...DD.ownerDocument.querySelectorAll(SD)].map(uD);
-         return function(DD, ED) {
-           const aD = [...ED],
-             cD = [],
- ... (20 more removed lines; see GitHub link above)
+           pU()
+         })).catch((UU => {
+           console.error("AD: Failed to load the hashed email ID:", UU)
+         })), new NU
```

#### 30. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1003-L1025` → after: `L239-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L239-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L239-L282) · [Before (L1003-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1003-L1025)

```diff
-     }
- 
-     function FD(DD, ED) {
-       const [aD, kD] = (0, cD.useState)((() => (0, vD.j)(DD)));
-       return (0, cD.useLayoutEffect)((() => {
-         var aD;
-         const cD = ED.current;
-         if (!cD) return;
-         const nD = (0, vD.j)(DD),
-           ID = () => {
-             const DD = CD(cD, nD);
-             kD((ED => {
-               const aD = null !== DD && void 0 !== DD ? DD : ED.length === nD.length ? ED : nD;
-               return aD.join() === ED.join() ? ED : aD
-             }))
-           };
- ... (7 more removed lines; see GitHub link above)
+       playRewarded(UU, pU) {
+         if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
+           console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
+           const aU = "video_reward";
+           window.aiptag.cmd.player.push((function() {
+             window.aiptag.adplayer.startPreRoll({
+               alias: aU
+             })
+           })), window.adStartSoPause(UU, {
+             onFailCb: pU
+           })
+         } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), pU()
+       }
+       playVideoAd(UU, pU) {
+         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (pU ? ` (alias: ${pU})` : "")), window.aiptag.cmd.player.push((function() {
+           window.aiptag.adplayer.startPreRoll({
+ ... (28 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1027` → after: `L284-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L284-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L284-L317) · [Before (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1027)

```diff
-       }), [DD, ED]), aD.length === (0, vD.j)(DD).length ? aD : (0, vD.j)(DD)
+       }
+       willRequestBanner() {
+         return "undefined" !== typeof window.aiptag.adplayer
+       }
+       renderBanner(UU) {
+         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
+         const {
+           divId: pU,
+           alias: aU
+         } = UU;
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.display({
+             adUnitName: pU,
+             alias: aU
+           })
+         })), console.log("AD: Requested aip banner", document.getElementById(UU.divId), aU ? `(alias: ${aU})` : "")
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1030` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L320) · [Before (L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1030)

```diff
-   8373: (DD, ED, aD) => {
+   8453: (UU, pU, aU) => {
```

#### 33. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1032-L1040` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L322) · [Before (L1032-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1032-L1040)

```diff
-       A: () => nD,
-       E: () => SD,
-       G: () => vD,
-       J: () => ID,
-       N: () => CD,
-       P: () => uD,
-       S: () => jD,
-       T: () => kD,
-       d: () => mD,
+       c: () => rU,
```

#### 34. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1043-L1052` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L325-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L325-L327) · [Before (L1043-L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1043-L1052)

```diff
-       m: () => VD,
-       p: () => FD,
-       t: () => yD,
-       x: () => TD
-     });
-     const cD = DD => ({
-       left: DD.left,
-       top: DD.top,
-       right: DD.right,
-       bottom: DD.bottom
+       k: () => AU,
+       o: () => XU,
+       r: () => VU
```

#### 35. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1055` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L338) · [Before (L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1055)

```diff
-     function mD(DD) {
+     function vU() {
```

#### 36. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1057-L1058` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L340-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L340-L341) · [Before (L1057-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1057-L1058)

```diff
-         x: (DD.left + DD.right) / 2,
-         y: (DD.top + DD.bottom) / 2
+         waiting: hU > 0,
+         newest: DU
```

#### 37. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1062-L1067` → after: `L345-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L345-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L345-L351) · [Before (L1062-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1062-L1067)

```diff
-     function kD(DD) {
-       return 0 === DD.length ? null : DD.reduce(((DD, ED) => ({
-         left: Math.min(DD.left, ED.left),
-         top: Math.min(DD.top, ED.top),
-         right: Math.max(DD.right, ED.right),
-         bottom: Math.max(DD.bottom, ED.bottom)
+     function AU() {
+       const UU = document.getElementById(cU);
+       return null === UU ? null : nU(UU).filter(MU).map((UU => ({
+         width: UU.clientWidth,
+         height: UU.clientHeight,
+         state: UU.ended ? "ended" : KU(UU) ? "playing" : "paused",
+         playedS: UU.currentTime
```

#### 38. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1092-L1123` → after: `L356-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L356-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L356-L362) · [Before (L1092-L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1092-L1123)

```diff
-       return Array.from(DD).flatMap((DD => {
-         const ED = DD.getBoundingClientRect();
-         return ED.width > 0 && ED.height > 0 ? [cD(ED)] : []
-       }))
-     }
- 
-     function sD(DD, ED) {
-       return ED.x >= DD.left && ED.x <= DD.right && ED.y >= DD.top && ED.y <= DD.bottom
-     }
- 
-     function ID(DD, ED, aD) {
-       let cD = null,
-         kD = 1 / 0;
-       for (const {
-           id: mD,
-           box: TD
- ... (16 more removed lines; see GitHub link above)
+       const pU = [...UU.querySelectorAll("video")];
+       for (const aU of UU.querySelectorAll("iframe")) {
+         let UU = null;
+         try {
+           UU = aU.contentDocument
+         } catch {}
+         null !== UU && pU.push(...nU(UU))
```

#### 39. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1128-L1160` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L367-L368) · [Before (L1128-L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1128-L1160)

```diff
-     function uD(DD, ED, aD) {
-       return {
-         left: aD.left,
-         top: aD.top,
-         right: DD - aD.right,
-         bottom: ED - aD.bottom
-       }
-     }
- 
-     function yD(DD, ED, aD, cD) {
-       const mD = (DD, ED, aD) => Math.max(Math.min(ED, 0), Math.min(Math.max(aD, 0), DD));
-       return {
-         x: mD(ED, cD.left - DD.left, cD.right - DD.right),
-         y: mD(aD, cD.top - DD.top, cD.bottom - DD.bottom)
-       }
-     }
- ... (17 more removed lines; see GitHub link above)
+     function MU(UU) {
+       return UU.clientWidth > 1 && UU.clientHeight > 1
```

#### 40. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1163-L1168` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L371-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L371-L372) · [Before (L1163-L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1163-L1168)

```diff
-     function jD(DD, ED) {
-       const aD = (DD, ED, aD, cD) => ED - DD > cD - aD ? aD - DD > ED - cD ? cD - ED : aD - DD : DD < aD ? aD - DD : ED > cD ? cD - ED : 0;
-       return {
-         x: aD(DD.left, DD.right, ED.left, ED.right),
-         y: aD(DD.top, DD.bottom, ED.top, ED.bottom)
-       }
+     function KU(UU) {
+       return !UU.paused && UU.currentTime > 0
```

#### 41. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1171-L1252` → after: `L378-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L378-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L378-L434) · [Before (L1171-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1171-L1252)

```diff
-     function VD(DD, ED, aD) {
-       return FD(DD, {
-         left: 0,
-         top: 0,
-         right: ED,
-         bottom: aD
-       }, 0)
-     }
-   },
-   8398: (DD, ED, aD) => {
-     aD.d(ED, {
-       B: () => VD,
-       E: () => jD,
-       H: () => FD,
-       d: () => uD,
-       f: () => GD,
- ... (66 more removed lines; see GitHub link above)
+     function rU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU,
+         aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VU;
+       const vU = document.getElementById(cU);
+       if (null === vU) return UU(!0), () => {};
+       const AU = {
+         opened: null,
+         shown: null
+       };
+       DU = AU;
+       let rU = !1;
+       const TU = UU => {
+         rU || (rU = !0, AU.opened = {
+           why: UU,
+           at: performance.now()
+         }, clearTimeout(iU), hU--, 0 === hU && vU.removeAttribute(XU))
+ ... (41 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1254-L1272` → after: `L436-L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L436-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L436-L461) · [Before (L1254-L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1254-L1272)

```diff
-         };
-         return DD.flatMap((DD => {
-           const TD = ED[DD];
-           if ("inventory" !== DD || !TD || TD.right - TD.left <= aD.right - aD.left && TD.bottom - TD.top <= aD.bottom - aD.top) return [DD];
-           const [vD, nD] = [kD("shop"), kD("bag")];
-           return vD && nD && !(0, cD.p)(vD, nD, 0) ? ["shop", "bag"].filter(mD) : [DD]
-         }))
-       },
-       eD = new Map([
-         ["cluster", uD],
-         ["inventory", yD]
-       ]),
-       bD = function(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return {
-           id: DD,
- ... (3 more removed lines; see GitHub link above)
+         },
+         xU = UU => {
+           let pU = !1;
+           for (const cU of UU) {
+             var aU;
+             "characterData" === cU.type && HU.test(null !== (aU = cU.target.textContent) && void 0 !== aU ? aU : "") && (pU = !0), "attributes" === cU.type && (null === cU.oldValue || cU.target.hasAttribute("autoplay") || qU.add(cU.target));
+             for (const UU of cU.addedNodes) {
+               var EU;
+               if (HU.test(null !== (EU = UU.textContent) && void 0 !== EU ? EU : "") && (pU = !0), "IFRAME" === UU.nodeName) ZU(UU);
+               else if (UU.nodeType === Node.ELEMENT_NODE)
+                 for (const pU of UU.querySelectorAll("iframe")) ZU(pU)
+             }
+           }
+           pU && WU("clickToPlay")
+         },
+         zU = new MutationObserver(xU);
+ ... (10 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1274-L1300` → after: `L463-L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L463-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L463-L483) · [Before (L1274-L1300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1274-L1300)

```diff
-       },
-       WD = ["cluster"],
-       wD = DD => {
-         const ED = DD ? TD : kD,
-           aD = ED => [ED, ...ID(ED, DD).flatMap(aD)],
-           cD = [...WD, ...(DD ? sD : nD).filter((DD => !WD.includes(DD) && !ED[DD]))];
-         return cD.flatMap(aD).map((ED => bD(ED, DD)))
-       },
-       MD = wD(!1),
-       AD = wD(!0),
-       PD = DD => DD ? AD : MD,
-       ND = Object.fromEntries(mD.I.map((DD => [DD, bD(DD)]))),
-       GD = "data-hud-el";
- 
-     function tD(DD, ED, aD, cD) {
-       const mD = aD(function(DD, ED) {
- ... (11 more removed lines; see GitHub link above)
+       }), sU);
+       let uU = -1 / 0;
+       const YU = () => {
+           uU = Date.now()
+         },
+         NU = [window, ...window.visualViewport ? [window.visualViewport] : []];
+       for (const EU of NU) EU.addEventListener("resize", YU);
+       window.addEventListener("orientationchange", YU);
+       const LU = Date.now(),
+         GU = LU + pU + CU,
+         SU = () => {
+           const pU = uU + bU - Date.now();
+           pU > 0 && Date.now() < GU ? iU = setTimeout(SU, Math.min(pU, GU - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-LU)/1e3}s, letting it take clicks`), TU("bound"), UU(!1))
+         };
+       let iU = setTimeout(SU, pU);
+       const jU = setTimeout((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1303` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L486) · [Before (L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1303)

```diff
-   8386: (DD, ED, aD) => {
+   8458: (UU, pU, aU) => {
```

#### 45. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1307-L1337` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L490) · [Before (L1307-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1307-L1337)

```diff
-       g: () => cD,
-       j: () => kD,
-       l: () => uD,
-       m: () => nD,
-       n: () => ID,
-       p: () => sD,
-       t: () => vD
-     });
-     const cD = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
-       mD = {
-         J: "jump",
-         C: "crouch",
-         A: "attack",
-         P: "attack",
-         U: "use",
-         X: "extra",
- ... (15 more removed lines; see GitHub link above)
+       g: () => EU
```

#### 46. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1339-L1367` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L492-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L492-L493) · [Before (L1339-L1367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1339-L1367)

```diff
- 
-     function vD(DD) {
-       const ED = DD.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!ED) return TD;
-       const aD = {},
-         mD = {};
-       for (const TD of cD) {
-         const DD = ED.querySelector(`.TouchSlot${TD} > .TouchKey`);
-         if (DD) {
-           var kD, vD;
-           aD[TD] = DD.cloneNode(!0);
-           const ED = (null !== (kD = null === (vD = DD.querySelector(".TouchKeyLabel")) || void 0 === vD ? void 0 : vD.textContent) && void 0 !== kD ? kD : "").split(/\s+/).filter((DD => !/[\d\xd7]/.test(DD))).join(" ");
-           ED && (mD[TD] = ED)
-         }
-       }
-       const nD = ED => {
- ... (13 more removed lines; see GitHub link above)
+     const EU = .05,
+       cU = .25;
```

#### 47. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1370-L1373` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L496-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L496-L497) · [Before (L1370-L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1370-L1373)

```diff
-       const {
-         faces: aD
-       } = DD;
-       return null === aD || cD.some((DD => mD[DD] === ED && void 0 !== aD[DD]))
+       const aU = Number.parseFloat(pU.getComputedStyle(UU).opacity);
+       return Number.isNaN(aU) ? 1 : aU
```

#### 48. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1376-L1381` → after: `L500-L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L500-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L500-L503) · [Before (L1376-L1381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1376-L1381)

```diff
-     function sD(DD, ED) {
-       const aD = {};
-       for (const cD of [...kD(ED), "G"]) {
-         const ED = DD.names[cD];
-         ED && (aD[mD[cD]] = ED)
-       }
+     function dU(UU, pU, aU) {
+       let EU = 1,
+         cU = UU;
+       for (; null !== cU;) EU *= XU(cU, aU), cU = cU === pU ? null : cU.parentElement;
```

#### 49. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1385-L1454` → after: `L507-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L507-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/110.js#L507-L517) · [Before (L1385-L1454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/110.js#L1385-L1454)

```diff
-     function ID(DD, ED) {
-       const {
-         faces: aD
-       } = DD;
-       if (null === aD) return [];
-       const cD = new Set(Object.keys(aD).map((DD => mD[DD])));
-       return kD(ED).filter((DD => !cD.has(mD[DD])))
-     }
- 
-     function uD(DD, ED) {
-       DD.replaceChildren(...[...ED.childNodes].map((DD => DD.cloneNode(!0))))
-     }
-   },
-   8390: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => vD,
- ... (54 more removed lines; see GitHub link above)
+     function HU(UU) {
+       const pU = UU.ownerDocument.defaultView;
+       if (null === pU) return !1;
+       const aU = pU.innerWidth * pU.innerHeight * cU;
+       for (const cU of UU.querySelectorAll("iframe")) {
+         var XU;
+         if (!(cU.clientWidth * cU.clientHeight < aU || !1 === (null === (XU = cU.checkVisibility) || void 0 === XU ? void 0 : XU.call(cU, {
+             visibilityProperty: !0
+           }))) && dU(cU, UU, pU) >= EU) return !0
+       }
+       return !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [111, 135];
+ export const ids = [111];
```

#### 2. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L119` → after: `L4-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L4-L85) · [Before (L4-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L4-L119)

```diff
-     8467: (DD, ED, aD) => {
-         aD.r(ED), aD.d(ED, {
-           default: () => sv
-         });
-         var cD = aD(70),
-           mD = aD(1399),
-           kD = aD.n(mD),
-           TD = aD(2084),
-           vD = aD(2092),
-           nD = aD(25),
-           sD = aD(85),
-           ID = aD(8471),
-           uD = aD(8478),
-           yD = aD(8487),
-           SD = aD(5024),
-           CD = aD(1435);
- ... (100 more removed lines; see GitHub link above)
+   8528: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => vU,
+       h: () => hU,
+       j: () => KU,
+       k: () => AU
+     });
+     var EU = aU(7729),
+       cU = aU(8500),
+       XU = aU(5271);
+     const dU = [{
+         id: "shop",
+         key: ".TouchInventoryKey.ShopKey",
+         x: "--touch-shop-onscreen-x",
+         y: "--touch-shop-onscreen-y",
+         on: "--touch-shop-onscreen-on"
+ ... (66 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L121-L173` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L87-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L87-L88) · [Before (L121-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L121-L173)

```diff
-           const mD = DD.slice(ED),
-             kD = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(mD);
-           if (kD) return kD[0].length;
-           const TD = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(mD);
-           if (TD) return TD[0].length;
-           wD.lastIndex = 0;
-           const vD = wD.exec(mD);
-           if (vD) return vD[0].length + ND(mD, vD[0].length);
-           const nD = /^!?([A-Za-z_]\w*)/.exec(mD);
-           if (!nD) return 0;
-           const sD = nD[1],
-             ID = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(sD);
-           let uD = nD[0].length;
-           if ((ID || /^[a-z]/.test(sD)) && "*" === mD[uD] && !/\w/.test(null !== (cD = mD[uD + 1]) && void 0 !== cD ? cD : "")) return uD + 1;
-           const yD = /^<[\w<>, ]*>/.exec(mD.slice(uD)),
-             SD = uD + (yD && aD.has(sD) ? yD[0].length : 0),
- ... (37 more removed lines; see GitHub link above)
+           const EU = sU.querySelector(pU.key),
+             cU = EU ? vU(EU) : null;
```

#### 4. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L175-L179` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L90-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L90-L93) · [Before (L175-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L175-L179)

```diff
-             name: "WGSL",
-             keywords: {
-               keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
-               type: "bool f16 f32 i32 u32 array atomic ptr",
-               literal: ["true", "false"]
+             vars: pU,
+             was: null !== (aU = null === cU || void 0 === cU ? void 0 : cU.move) && void 0 !== aU ? aU : {
+               x: 0,
+               y: 0
```

#### 5. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L181-L193` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L95-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L95-L97) · [Before (L181-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L181-L193)

```diff
-             contains: [DD.C_LINE_COMMENT_MODE, DD.C_BLOCK_COMMENT_MODE, {
-               scope: "meta",
-               match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
-             }, {
-               scope: "type",
-               match: new RegExp(`\\b(?:${WD}|Bloxd\\w*)\\b`)
-             }, {
-               scope: "number",
-               match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
-             }, {
-               scope: "title.function",
-               match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
-             }]
+             box: cU && cU.width > 0 && cU.height > 0 ? cU : null,
+             placed: nU(UU.documentElement, pU.id),
+             ownMove: AU(UU.documentElement, pU.id)
```

#### 6. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L195-L202` → after: `L99-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L99-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L99-L116) · [Before (L195-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L195-L202)

```diff
-         }));
-         const tD = {
-             js: "javascript",
-             ts: "typescript",
-             javascript: "javascript",
-             typescript: "typescript",
-             wgsl: "wgsl"
-           },
+         })),
+         [CU, rU] = VU,
+         TU = CU.box && rU.box && !CU.ownMove && !rU.ownMove && (CU.placed || rU.placed) && CU.box.left < rU.box.right && rU.box.left < CU.box.right ? (0, cU.Q)([CU.box, rU.box]) : null;
+       for (const {
+           vars: EU,
+           was: dU,
+           box: HU,
+           placed: vU
+         }
+         of VU) {
+         let UU = {
+           x: 0,
+           y: 0
+         };
+         if (vU && !HU) continue;
+         const pU = null !== TU && void 0 !== TU ? TU : vU ? HU : null;
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L204-L493` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L118-L119) · [Before (L204-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L204-L493)

```diff
-             javascript: "JavaScript",
-             typescript: "TypeScript",
-             wgsl: "WGSL"
-           },
-           HD = 24;
- 
-         function QD(DD) {
-           let {
-             code: ED,
-             lang: aD,
-             compact: mD = !1
-           } = DD;
-           const TD = (0, cD.useMemo)((() => function(DD, ED) {
-               const aD = tD[ED];
-               return aD ? ID.e.highlight(DD, {
-                 language: aD
- ... (274 more removed lines; see GitHub link above)
+             x: MU(aU.x),
+             y: MU(aU.y)
```

#### 8. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L497-L1083` → after: `L122-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L122-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L122-L218) · [Before (L497-L1083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L497-L1083)

```diff
- 
-         function mE(DD, ED, aD) {
-           return DD.toLowerCase().includes(aD) || ED.some((DD => (0, rD.j)(DD).toLowerCase().includes(aD)))
-         }
- 
-         function kE(DD, ED) {
-           const {
-             cards: aD
-           } = cE(DD);
-           return !ED || DD.heading.text.toLowerCase().includes(ED) ? aD : aD.filter((DD => mE(DD.heading.text, DD.blocks, ED)))
-         }
-         const TE = "shaders",
-           vE = "shaders";
-         let nE = null;
- 
-         function sE() {
- ... (571 more removed lines; see GitHub link above)
+         UU.x === dU.x && UU.y === dU.y || (0 === UU.x && 0 === UU.y ? (sU.style.removeProperty(EU.x), sU.style.removeProperty(EU.y), EU.on && sU.style.removeProperty(EU.on)) : (sU.style.setProperty(EU.x, `${UU.x}px`), sU.style.setProperty(EU.y, `${UU.y}px`), EU.on && sU.style.set … [truncated]
+       }
+     }
+     const VU = new WeakMap;
+ 
+     function bU(UU) {
+       var pU;
+       const aU = UU.defaultView;
+       if (!aU || !UU.body) return null;
+       let EU = VU.get(UU);
+       null !== (pU = EU) && void 0 !== pU && pU.isConnected || (EU = UU.createElement("div"), EU.setAttribute("aria-hidden", "true"), EU.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: … [truncated]
+       const cU = EU.getBoundingClientRect();
+       return cU.width <= 0 || cU.height <= 0 ? null : {
+         top: cU.top,
+         right: aU.innerWidth - cU.right,
+         bottom: aU.innerHeight - cU.bottom,
+ ... (81 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1085-L1374` → after: `L220-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L220-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L220-L667) · [Before (L1085-L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L1085-L1374)

```diff
- 
-         function rE(DD, ED) {
-           let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-           const cD = ED.slug ? `${DD}/${ED.slug}` : DD;
-           return aD ? `${cD}#${aD}` : cD
-         }
-         var qE = aD(8535);
-         const BE = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
-           JE = new Set(["GameApi", "Console", "_TypeOf"]),
-           RE = 4;
- 
-         function XE(DD) {
-           let ED = DD.length;
-           for (; ED > 0 && "" === DD[ED - 1].trim();) ED--;
-           return DD.slice(0, ED)
-         }
- ... (274 more removed lines; see GitHub link above)
+       for (const EU of UU) aU(EU, 0);
+       return pU
+     }
+ 
+     function MU(UU) {
+       return Array.from(UU.children).filter((UU => !UU.classList.contains("HotBarRow")))
+     }
+ 
+     function KU(UU, pU, aU, EU) {
+       let cU = UU;
+       for (let XU = 0; XU < pU.length; XU++) {
+         const UU = aU(cU),
+           XU = pU.filter((pU => pU.left < UU.right && pU.right > UU.left && pU.top < UU.bottom && pU.bottom > UU.top));
+         if (0 === XU.length) break;
+         cU = EU(Math.min(...XU.map((UU => UU.top))))
+       }
+ ... (432 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1376` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L669-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L669-L670) · [Before (L1376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L1376)

```diff
-             code: ED
+             box: pU,
+             gap: aU
```

#### 11. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1378-L1392` → after: `L672-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L672-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L672-L701) · [Before (L1378-L1392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L1378-L1392)

```diff
-           const aD = (0, cD.useContext)(ca),
-             mD = (0, cD.useContext)(ma);
-           if ((0, cD.useContext)(Ta)) return (0, CD.jsx)("code", {
-             className: "DocsInlineCode",
-             children: ED
-           });
-           if ("codeApi" === mD && gE().has(ED)) return (0, CD.jsx)(ja, {
-             type: ED
-           });
-           const kD = Da(ED, mD);
-           if (kD) return (0, CD.jsx)(TD.e, {
-             className: "DocsInlineCode DocsSymbolLink",
-             to: rE(aD, NE(kD.pageId), kD.anchor),
-             children: ED
-           });
+           return (0, EU.B)(pU, aU)
+         })),
+         DU = pU => ({
+           left: UU.left + pU.x,
+           top: UU.top + pU.y,
+           right: UU.right + pU.x,
+           bottom: UU.bottom + pU.y
+         }),
+         vU = (UU, pU) => !UU.some((UU => (0, EU.m)(DU(pU), UU, 0)));
+       if (vU(hU, {
+           x: 0,
+           y: 0
+         })) return {
+         x: 0,
+         y: 0
+       };
+ ... (14 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1394-L1433` → after: `L703-L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L703-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L703-L1008) · [Before (L1394-L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L1394-L1433)

```diff
-           return (0, CD.jsxs)("code", {
-             className: "DocsInlineCode",
-             children: [vD && (0, CD.jsx)(sa, {
-               colour: vD
-             }), ED]
-           })
-         }
- 
-         function Sa(DD) {
-           let {
-             text: ED
-           } = DD;
-           const aD = [];
-           let mD = 0;
-           for (const cD of ED.matchAll(rD.g)) {
-             cD.index > mD && aD.push(...Ia(ED.slice(mD, cD.index)));
- ... (24 more removed lines; see GitHub link above)
+           return pU.left >= aU.left && pU.top >= aU.top && pU.right <= aU.right && pU.bottom <= aU.bottom
+         },
+         MU = null !== (dU = null !== (HU = null !== (sU = AU.find((UU => vU(hU, UU) && nU(UU) && vU(cU, UU) && vU(XU, UU)))) && void 0 !== sU ? sU : AU.find((UU => vU(hU, UU) && nU(UU) && vU(cU, UU)))) && void 0 !== HU ? HU : AU.find(nU)) && void 0 !== dU ? dU : AU[0];
+       return {
+         x: Math.round(MU.x),
+         y: Math.round(MU.y)
+       }
+     }
+ 
+     function nU(UU, pU, aU, XU) {
+       if (!pU || !(0, EU.m)(UU, (0, EU.B)(pU, cU.d), 0)) return {
+         x: 0,
+         y: 0
+       };
+       const dU = (0, cU.Q)(Math.floor(pU.top - cU.d - UU.bottom), XU, (pU => ({
+         left: UU.left,
+ ... (290 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1435` → after: `L1010-L1011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1010-L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L1010-L1011) · [Before (L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L1435)

```diff
-             type: ED
+             slot: pU,
+             probe: aU
```

#### 14. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1437-L1456` → after: `L1013-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1013-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L1013-L1015) · [Before (L1437-L1456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L1437-L1456)

```diff
-           const aD = gE(),
-             mD = [];
-           for (const cD of ED.trim().matchAll(Ca)) {
-             const [DD, ED, kD, TD, vD] = cD;
-             ED ? mD.push((0, CD.jsx)("span", {
-               className: "DocsTypeString",
-               children: DD
-             })) : kD && aD.has(kD) ? mD.push((0, CD.jsx)(Wa, {
-               name: kD,
-               definition: aD.get(kD)
-             })) : kD ? mD.push((0, CD.jsx)("span", {
-               className: Fa.has(kD) ? "DocsTypeKeyword" : "DocsTypeName",
-               children: DD
-             })) : TD ? mD.push((0, CD.jsx)("span", {
-               className: "DocsTypeNumber",
-               children: DD
- ... (4 more removed lines; see GitHub link above)
+           return {
+             slot: pU,
+             face: AU(aU)
```

#### 15. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1458-L1658` → after: `L1017-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1017-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L1017-L1029) · [Before (L1458-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L1458-L1658)

```diff
-           return (0, CD.jsx)("code", {
-             className: "DocsInlineCode DocsTypeText",
-             children: mD.map(((DD, ED) => (0, CD.jsx)(cD.Fragment, {
-               children: DD
-             }, ED)))
-           })
-         }
-         const Va = 480,
-           ea = 6;
-         let ba = 0;
- 
-         function Wa(DD) {
-           let {
-             name: ED,
-             definition: aD
-           } = DD;
- ... (185 more removed lines; see GitHub link above)
+         }));
+         if (EU.every((UU => {
+             let {
+               face: pU
+             } = UU;
+             return null === pU
+           }))) return null;
+         const cU = [...UU.querySelectorAll(":scope > .TouchKeyHit")].filter((UU => UU.classList.contains("BoostKey") || !pU.some((pU => UU.classList.contains(`TouchSlot${pU}`))))).map(MU),
+           XU = [...UU.ownerDocument.querySelectorAll(KU)].map(nU);
+         return vU(EU, [...cU, ...XU].filter((UU => null !== UU)))
+       } finally {
+         for (const {
+             probe: UU
```

#### 16. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1660-L1838` → after: `L1031-L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1031-L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L1031-L1047) · [Before (L1660-L1838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L1660-L1838)

```diff
-         };
-         var ta = aD(442),
-           Ka = aD(2748);
- 
-         function Ha(DD) {
-           return DD.startsWith("fa-")
-         }
-         const Qa = {
-             text: "Text",
-             icon: "Icon",
-             progressBar: "Progress bar",
-             keyBinding: "Key binding",
-             other: "Other"
-           },
-           ra = {
-             text: "Text",
- ... (163 more removed lines; see GitHub link above)
+           of aU) UU.remove()
+       }
+     }
+ 
+     function bU(UU, pU) {
+       const [aU, XU] = (0, EU.useState)((() => (0, HU.i)(UU)));
+       return (0, EU.useLayoutEffect)((() => {
+         var aU;
+         const EU = pU.current;
+         if (!EU) return;
+         const sU = (0, HU.i)(UU),
+           vU = () => {
+             const UU = VU(EU, sU);
+             XU((pU => {
+               const aU = null !== UU && void 0 !== UU ? UU : pU.length === sU.length ? pU : sU;
+               return aU.join() === pU.join() ? pU : aU
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1840-L1876` → after: `L1049-L1283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1049-L1283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L1049-L1283) · [Before (L1840-L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L1840-L1876)

```diff
-           return function(DD) {
-             const ED = Object.keys(DD);
-             return "string" === typeof DD.str && 1 === ED.length ? DD.str : DD
-           }(cD(Ra(DD), 0))
-         }
- 
-         function La(DD, ED) {
-           const aD = qa(DD),
-             cD = Ja[aD].find((DD => DD.path.join(".") === ED.join("."))),
-             mD = null !== cD && void 0 !== cD && cD.isRequired && "other" !== aD ? Xa(ra[aD], ED) : void 0;
-           return oa(DD, ED, mD)
-         }
- 
-         function xa(DD) {
-           switch (qa(DD)) {
-             case "text":
- ... (21 more removed lines; see GitHub link above)
+         vU();
+         const AU = (0, DU.k)(vU),
+           nU = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(vU);
+         null === nU || void 0 === nU || nU.observe(null !== (aU = EU.closest(".BottomRightElements")) && void 0 !== aU ? aU : EU);
+         const MU = [(0, cU.o)(dU.c, vU), (0, cU.o)(hU.d, vU), (0, cU.o)(dU.u, vU)];
+         return () => {
+           AU(), null === nU || void 0 === nU || nU.disconnect();
+           for (const UU of MU) UU()
+         }
+       }), [UU, pU]), aU.length === (0, HU.i)(UU).length ? aU : (0, HU.i)(UU)
+     }
+   },
+   8500: (UU, pU, aU) => {
+     aU.d(pU, {
+       B: () => HU,
+       D: () => DU,
+ ... (219 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L1891-L2117` → after: `L1286-L1461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1286-L1461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L1286-L1461) · [Before (L1891-L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L1891-L2117)

```diff
- 
-         function ha(DD) {
-           let ED = "";
-           for (let mD = 0; mD < DD.length; mD++) {
-             const kD = DD[mD];
-             if ("\\" === kD) {
-               var aD;
-               const cD = null !== (aD = DD[mD + 1]) && void 0 !== aD ? aD : "";
-               ED += "'" === cD ? "'" : kD + cD, mD++
-             } else if ('"' === kD) ED += '\\"';
-             else {
-               var cD;
-               ED += null !== (cD = la[kD]) && void 0 !== cD ? cD : kD
-             }
-           }
-           return `"${ED}"`
- ... (211 more removed lines; see GitHub link above)
+         return UU.flatMap((UU => {
+           const dU = pU[UU];
+           if ("inventory" !== UU || !dU || dU.right - dU.left <= aU.right - aU.left && dU.bottom - dU.top <= aU.bottom - aU.top) return [UU];
+           const [HU, sU] = [XU("shop"), XU("bag")];
+           return HU && sU && !(0, EU.m)(HU, sU, 0) ? ["shop", "bag"].filter(cU) : [UU]
+         }))
+       },
+       CU = new Map([
+         ["cluster", vU],
+         ["inventory", AU]
+       ]),
+       rU = function(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return {
+           id: UU,
+           label: `hudLayout:${UU}`,
+ ... (160 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2119-L2122` → after: `L1463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L1463) · [Before (L2119-L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L2119-L2122)

```diff
-             level: ED,
-             text: aD,
-             anchor: cD,
-             className: mD
+             id: aU
```

#### 20. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2124-L8423` → after: `L1465-L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1465-L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/111.js#L1465-L1492) · [Before (L2124-L8423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/111.js#L2124-L8423)

```diff
-           const TD = `h${Math.min(ED,6)}`;
-           return (0, CD.jsxs)(TD, {
-                 id: cD,
-                 className: kD()("DocsHeading", mD),
-                 children: [(0, CD.jsx)(Sa, {
-                       text: aD
-                     }), (0, CD.jsx)("a", {
-                         className: "DocsHeadingAnchor",
-                         href: `#${cD}`,
-                         "aria-label": `Link to ${aD.replace(/`/g,"")}`,children:"#"})]})}function Ec(DD){let{items:ED,ordered:aD}=DD;const cD=aD?"ol":"ul";return(0,CD.jsx)(cD,{className:"DocsList",children:ED.map(((DD,ED)=>(0,CD.jsxs)("li",{children:[(0,CD.jsx)(Sa,{text:DD.text}) … [truncated]
-                           1,
-                           2
-                         })\ s * ([ ^ `]+?)\s*\1$/);return ED?ED[2]:null}function Sc(DD){return"paragraph"===DD.kind&&""===DD.text.trim()}function Cc(DD){const ED={name:DD.heading.text,description:[],params:[],returns:null};let aD="description";for(const mD of DD.blocks)if(!Sc(mD) … [truncated]
-                               name: DD.trim()
-                             }))))): "table" === DD.kind && null !== (ED = DD.header[0]) && void 0 !== ED && ED.startsWith("Song") ? DD.rows.map((DD => {
-                               let [ED, aD] = DD;
- ... (6284 more removed lines; see GitHub link above)
+           return AU ? AU.has(aU) && !DU(aU) : aU === UU
+         })),
+         MU = new Set;
+       for (const cU of pU) cU.id === UU || null !== AU && void 0 !== AU && AU.has(cU.id) || MU.has(cU.id) || DU(cU.id) || sU.has(cU.id) || nU.some((UU => {
+         let {
+           id: pU,
+           box: XU
+         } = UU;
+         return !hU(pU, cU.id, aU, dU) && (vU(pU) || vU(cU.id)) && (0, EU.m)(XU, cU.box, HU)
+       })) && MU.add(cU.id);
+       return [...MU]
+     }
+   },
+   8467: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => EU
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112];
+ export const ids = [112, 135];
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L480` → after: `L4-L1423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4-L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/112.js#L4-L1423) · [Before (L4-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/112.js#L4-L480)

```diff
-   43216: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => mD,
-       g: () => cD
-     });
-     const cD = 3,
-       mD = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
-   },
-   43220: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => kD,
- ... (461 more removed lines; see GitHub link above)
+     8597: (UU, pU, aU) => {
+         aU.r(pU), aU.d(pU, {
+           default: () => gH
+         });
+         var EU = aU(76),
+           cU = aU(1423),
+           XU = aU.n(cU),
+           dU = aU(2078),
+           HU = aU(2082),
+           sU = aU(28),
+           hU = aU(89),
+           DU = aU(8601),
+           vU = aU(8612),
+           AU = aU(8620),
+           nU = aU(5157),
+           MU = aU(1455);
+ ... (1404 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L482-L495` → after: `L1425-L1692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1425-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/112.js#L1425-L1692) · [Before (L482-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/112.js#L482-L495)

```diff
-           mD !== ED && (ED = mD, DD(cD.g.UiCapture, cD.x.Keyboard, 0, 0, mD ? cD.x.Keyboard : 0))
-         },
-         mD = DD => {
-           aD(DD.target)
-         },
-         kD = DD => {
-           aD(DD.relatedTarget)
-         },
-         vD = () => {
-           aD(document.activeElement)
-         },
-         nD = {
-           capture: !0,
-           passive: !0
+           return (0, MU.jsxs)("code", {
+             className: "DocsInlineCode",
+             children: [HU && (0, MU.jsx)(Ta, {
+               colour: HU
+             }), pU]
+           })
+         }
+ 
+         function la(UU) {
+           let {
+             text: pU
+           } = UU;
+           const aU = [];
+           let cU = 0;
+           for (const EU of pU.matchAll(uU.i)) {
+             EU.index > cU && aU.push(...fa(pU.slice(cU, EU.index)));
+ ... (252 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L497-L523` → after: `L1694-L8514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1694-L8514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/112.js#L1694-L8514) · [Before (L497-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/112.js#L497-L523)

```diff
-       return document.addEventListener("focusin", mD, nD), document.addEventListener("focusout", kD, nD), document.addEventListener("keydown", vD, nD), aD(document.activeElement), () => {
-         document.removeEventListener("focusin", mD, nD), document.removeEventListener("focusout", kD, nD), document.removeEventListener("keydown", vD, nD)
-       }
-     }
-     const nD = new Map;
- 
-     function sD(DD, ED) {
-       var aD;
-       let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       nD.set(cD, (null !== (aD = nD.get(cD)) && void 0 !== aD ? aD : 0) & ~DD | ED & DD);
-       let kD = 0;
-       for (const mD of nD.values()) kD |= mD;
-       return (0, mD.A)(DD, kD & DD)
-     }
-   },
-   10632: (DD, ED, aD) => {
- ... (11 more removed lines; see GitHub link above)
+ 
+         function ia(UU) {
+           const pU = UU.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);
+           return pU && Object.hasOwn(Sa, pU[1]) ? pU[1] : null
+         }
+         var ja = aU(467),
+           ea = aU(2733);
+ 
+         function Qa(UU) {
+           return UU.startsWith("fa-")
+         }
+         const ta = {
+             text: "Text",
+             icon: "Icon",
+             progressBar: "Progress bar",
+             keyBinding: "Key binding",
+ ... (6805 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L2)

```diff
- export const ids = [90, 113, 284];
+ export const ids = [113];
```

#### 2. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L4)

```diff
-   43423: (DD, ED, aD) => {
+   43475: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L7-L11` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L7) · [Before (L7-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L7-L11)

```diff
-       g: () => tD,
-       h: () => GD,
-       i: () => wD,
-       l: () => PD,
-       p: () => ND
+       g: () => EU
```

#### 4. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L13-L92` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L9-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L9-L14) · [Before (L13-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L13-L92)

```diff
-     var cD = aD(70),
-       mD = aD(85),
-       kD = aD(3407),
-       TD = aD(3476),
-       vD = aD(13737),
-       nD = aD(2772),
-       sD = aD(5769),
-       ID = aD(2381),
-       uD = aD(25),
-       yD = aD(442),
-       SD = aD(1415),
-       CD = aD(2e3),
-       FD = aD(13739),
-       jD = (aD(43092), aD(2007)),
-       VD = aD(1435);
-     const eD = Object.entries(kD.h),
- ... (64 more removed lines; see GitHub link above)
+     const EU = 3,
+       cU = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 5. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L291` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L17) · [Before (L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L291)

```diff
-   43031: (DD, ED, aD) => {
+   43478: (UU, pU, aU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L522-L21644` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L21-L22) · [Before (L522-L21644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L522-L21644)

```diff
-     });
-     aD(43011);
-     var cD = aD(2638),
-       mD = aD(2040),
-       kD = aD(70),
-       TD = aD(1399),
-       vD = aD.n(TD),
-       nD = aD(43025),
-       sD = aD(2e3),
-       ID = aD(2729),
-       uD = aD(1435);
- 
-     function yD() {
-       const DD = 2e3,
-         [ED, aD] = (0, kD.useState)(null),
-         [cD, mD] = (0, kD.useState)(null),
- ... (21107 more removed lines; see GitHub link above)
+     });
+     let EU = () => null;
```

#### 7. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21647` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L25) · [Before (L21647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21647)

```diff
-       return DD <= cD[0]
+       EU = UU
```

#### 8. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21650-L21651` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L28-L29) · [Before (L21650-L21651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21650-L21651)

```diff
-     function TD(DD) {
-       return DD >= cD[cD.length - 1]
+     function XU(UU, pU) {
+       return EU(UU, pU)
```

#### 9. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21654` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L32) · [Before (L21654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21654)

```diff
-   43049: (DD, ED, aD) => {
+   8660: (UU, pU, aU) => {
```

#### 10. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21656-L21659` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L34-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L34-L43) · [Before (L21656-L21659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21656-L21659)

```diff
-       D: () => SD,
-       c: () => ID,
-       f: () => CD,
-       j: () => kD,
+       A: () => fU,
+       C: () => FU,
+       F: () => PU,
+       H: () => IU,
+       J: () => CU,
+       M: () => dU,
+       Q: () => HU,
+       U: () => RU,
+       e: () => lU,
+       g: () => TU,
```

#### 11. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21664-L21665` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L48) · [Before (L21664-L21665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21664-L21665)

```diff
-       w: () => VD,
-       z: () => sD
+       w: () => rU
```

#### 12. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21667-L21670` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L50-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L50-L56) · [Before (L21667-L21670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21667-L21670)

```diff
-     var cD = aD(28),
-       mD = aD(1815);
-     const kD = "clientGameKillfeedChanged";
-     let TD = null;
+     var EU = aU(8662);
+     const cU = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let XU = cU;
```

#### 13. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21672-L21673` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L58-L59) · [Before (L21672-L21673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21672-L21673)

```diff
-     function vD() {
-       return (0, mD.f)() ? null : TD
+     function dU(UU) {
+       XU = null !== UU && void 0 !== UU ? UU : cU
```

#### 14. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21677` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L63) · [Before (L21677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21677)

```diff
-       cD.l.Ou(kD)
+       return XU
```

#### 15. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21681-L21682` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L76-L77) · [Before (L21681-L21682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21681-L21682)

```diff
-       return TD = DD, nD(), () => {
-         TD === DD && (TD = null, nD())
+       return sU.add(UU), () => {
+         sU.delete(UU)
```

#### 16. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21688-L21689` → after: `L81-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L81-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L81-L86) · [Before (L21688-L21689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21688-L21689)

```diff
-     function yD() {
-       return !(0, mD.f)() && uD
+     function CU(UU, pU) {
+       for (const EU of sU) try {
+         EU(UU)
+       } catch (aU) {
+         pU(aU)
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21692-L21694` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L89-L91) · [Before (L21692-L21694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21692-L21694)

```diff
-     function SD() {
-       return uD = !0, cD.l.Ou(ID), () => {
-         uD = !1, cD.l.Ou(ID)
+     function rU(UU) {
+       return hU.add(UU), () => {
+         hU.delete(UU)
```

#### 18. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21700-L21701` → after: `L95-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L95-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L95-L102) · [Before (L21700-L21701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21700-L21701)

```diff
-     function jD() {
-       return (0, mD.f)() ? null : FD
+     function TU(UU, pU) {
+       const aU = DU < 0 ? 0 : UU - DU;
+       DU = UU;
+       for (const cU of hU) try {
+         cU(aU)
+       } catch (EU) {
+         pU(EU)
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21705-L21706` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L106-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L106-L107) · [Before (L21705-L21706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21705-L21706)

```diff
-       return FD = DD, cD.l.Ou(CD), () => {
-         FD === DD && (FD = null, cD.l.Ou(CD))
+       return vU.add(UU), () => {
+         vU.delete(UU)
```

#### 20. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21725-L21732` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L112-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L112-L114) · [Before (L21725-L21732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21725-L21732)

```diff
-       let ED = !0;
-       cD++, 1 === cD && kD();
-       const aD = () => {
-         ED && (ED = !1, null === DD || void 0 === DD || DD.removeEventListener("abort", aD), cD--, 0 === cD && kD())
-       };
-       return null !== DD && void 0 !== DD && DD.aborted ? aD() : null === DD || void 0 === DD || DD.addEventListener("abort", aD, {
-         once: !0
-       }), aD
+       return AU.add(UU), () => {
+         AU.delete(UU)
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21735-L21737` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L118-L119) · [Before (L21735-L21737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21735-L21737)

```diff
-     function vD(DD, ED) {
-       const aD = TD(ED);
-       return DD.then(aD, aD), DD
+     function lU(UU) {
+       qU += UU
```

#### 22. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21741` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L123-L124) · [Before (L21741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21741)

```diff
-       return cD > 0
+       const UU = qU;
+       return qU = 0, UU
```

#### 23. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21761-L21762` → after: `L133-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L133-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L133-L136) · [Before (L21761-L21762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21761-L21762)

```diff
-     function TD() {
-       kD.h.setItem(cD.$b, kD.h.getItem(cD.$b) + 1), (0, mD.is99NightsCrazyGamesBundle)() && kD.h.setItem(cD.Yb, kD.h.getItem(cD.Yb) + 1)
+     function PU(UU) {
+       return VU.add(UU), () => {
+         VU.delete(UU)
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21767` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L140) · [Before (L21767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21767)

```diff
-       kD.h.setItem(vD, kD.h.getItem(vD) + 1)
+       nU = 0, MU = 0, DU = -1
```

#### 25. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21770-L21771` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L143-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L143-L147) · [Before (L21770-L21771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21770-L21771)

```diff
-     function sD() {
-       kD.h.setItem(vD, kD.h.getItem(vD) - 1)
+     function ZU(UU, pU) {
+       if ("paced" === UU) return MU += pU, null;
+       if ("drawn" !== UU && "skipped" !== UU) return null;
+       const aU = pU + MU;
+       return MU = 0, aU
```

#### 26. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21774-L21882` → after: `L150-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L150-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L150-L157) · [Before (L21774-L21882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21774-L21882)

```diff
-     function ID() {
-       return kD.h.getItem(cD.$b) - kD.h.getItem(vD)
-     }
-   },
-   39774: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       soundManager: () => VD,
-       soundVolumes: () => FD
-     });
-     var cD = aD(14255),
-       mD = aD(8652),
-       kD = aD(14245),
-       TD = aD(39778),
-       vD = aD(39803),
-       nD = aD(28),
-       sD = aD(25),
- ... (93 more removed lines; see GitHub link above)
+     function xU(UU, pU, aU, cU) {
+       const XU = (0, EU.i)(pU),
+         dU = UU > 0 ? performance.now() : 0;
+       for (let EU = 0; EU < UU; EU++)
+         for (const UU of KU) try {
+           UU()
+         } catch (HU) {
+           cU(HU)
```

#### 27. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21884-L21889` → after: `L159-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L159-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L159-L165) · [Before (L21884-L21889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21884-L21889)

```diff
-         return mD
-       }
-       makeSound(DD, ED) {
-         (0, SD.e)(ED);
-         const aD = new jD(ED, sD.d.get("soundVolume"));
-         return DD[ED] = aD, aD
+       if (UU > 0 && lU(performance.now() - dU), null !== aU) {
+         for (const UU of vU) try {
+           UU(aU)
+         } catch (HU) {
+           cU(HU)
+         }
+         nU += aU
```

#### 28. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21891-L21892` → after: `L167-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L167-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L167-L174) · [Before (L21891-L21892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21891-L21892)

```diff
-       freeSoundsAfterGame() {
-         (0, CD.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       if ("drawn" === pU) {
+         const UU = nU;
+         nU = 0;
+         for (const pU of AU) try {
+           pU(UU)
+         } catch (HU) {
+           cU(HU)
+         }
```

#### 29. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21894-L21895` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L176-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L176-L179) · [Before (L21894-L21895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21894-L21895)

```diff
-       freeSounds() {
-         for (const [DD, ED] of Object.entries(this.stereoSounds)) !ID.e.has((0, cD.l)(DD)) && ED.loaded() && (ED.unloadOnceIdle(), delete this.stereoSounds[DD])
+       for (const EU of VU) try {
+         EU(UU, XU)
+       } catch (HU) {
+         cU(HU)
```

#### 30. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21899` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L183) · [Before (L21899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21899)

```diff
-   42402: (DD, ED, aD) => {
+   8684: (UU, pU, aU) => {
```

#### 31. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21901-L21904` → after: `L185-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L185-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L185-L189) · [Before (L21901-L21904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21901-L21904)

```diff
-       b: () => MD,
-       e: () => tD,
-       h: () => KD,
-       l: () => HD
+       c: () => cU,
+       f: () => XU,
+       j: () => dU,
+       m: () => EU,
+       n: () => HU
```

#### 32. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21925-L21941` → after: `L192-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L192-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L192-L452) · [Before (L21925-L21941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21925-L21941)

```diff
-         redTeam: kD.e,
-         blueTeam: jD.c,
-         greenTeam: bD.g,
-         yellowTeam: VD.e,
-         cyanTeam: nD.e,
-         whiteTeam: SD.faPlus,
-         pinkTeam: ID.g,
-         grayTeam: uD.e,
-         blackTeam: FD.e,
-         orangeTeam: eD.h,
-         lilacTeam: TD.g,
-         purpleTeam: yD.h,
-         magentaTeam: vD.d,
-         brownTeam: cD.f,
-         limeTeam: mD.faBolt,
-         lightGrayTeam: sD.i,
- ... (1 more removed lines; see GitHub link above)
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+         F8: 8,
+         F9: 9,
+         Digit0: 10,
+         Digit1: 11,
+         Digit2: 12,
+         Digit3: 13,
+         Digit4: 14,
+         Digit5: 15,
+         Digit6: 16,
+ ... (245 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21943-L21982` → after: `L454-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L454-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L454-L462) · [Before (L21943-L21982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21943-L21982)

```diff
-       MD = Object.fromEntries(Object.values(wD).map((DD => [AD(DD), DD])));
- 
-     function AD(DD) {
-       return `team-${DD.iconName}`
-     }
-     const PD = new Map;
-     for (const [QD, rD] of Object.entries(wD)) {
-       const DD = AD(rD),
-         ED = WD.w[QD];
-       ED && PD.set(ED.toLowerCase(), {
-         icon: DD,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
- ... (24 more removed lines; see GitHub link above)
+       dU = {
+         jump: [188],
+         crouch: [189],
+         SwapCameraZoom: [190],
+         Zoom: [191],
+         "primary-fire": [195],
+         "alt-fire": [196]
+       },
+       HU = [16]
```

#### 34. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21984` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L464) · [Before (L21984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L21984)

```diff
-   43240: (DD, ED, aD) => {
+   8477: (UU, pU, aU) => {
```

#### 35. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22013-L22020` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L468) · [Before (L22013-L22020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L22013-L22020)

```diff
-       f: () => ND,
-       h: () => wD,
-       j: () => AD,
-       l: () => WD,
-       o: () => qD,
-       p: () => GD,
-       t: () => tD,
-       x: () => MD
+       i: () => hU
```

#### 36. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22022-L22094` → after: `L470-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L470-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L470-L472) · [Before (L22022-L22094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L22022-L22094)

```diff
-     var cD = aD(7842);
-     const mD = 30,
-       kD = 4,
-       TD = 10,
-       vD = 5,
-       nD = 3;
-     let sD = 0,
-       ID = [],
-       uD = !1,
-       yD = !1,
-       SD = null,
-       CD = !1,
-       FD = Number.NEGATIVE_INFINITY,
-       jD = [],
-       VD = [],
-       eD = [];
- ... (57 more removed lines; see GitHub link above)
+     var EU = aU(5061),
+       cU = aU(5065);
+     const XU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
```

#### 37. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22097-L22110` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L475) · [Before (L22097-L22110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L22097-L22110)

```diff
-       return DD.costAware
-     }
- 
-     function HD() {
-       return 0 === sD && ID.length > 0 && ID.every(KD)
-     }
- 
-     function QD() {
-       const DD = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return eD.push(DD), () => (eD = eD.filter((ED => ED !== DD)), DD)
+       return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !XU.has(UU.type))
```

#### 38. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22114-L22115` → after: `L479-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L479-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L479-L498) · [Before (L22114-L22115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L22114-L22115)

```diff
-       return jD.push(DD), () => {
-         jD = jD.filter((ED => ED !== DD))
+       let pU = null;
+       const aU = aU => {
+           const cU = dU(aU);
+           cU !== pU && (pU = cU, UU(EU.f.UiCapture, EU.s.Keyboard, 0, 0, cU ? EU.s.Keyboard : 0))
+         },
+         cU = UU => {
+           aU(UU.target)
+         },
+         XU = UU => {
+           aU(UU.relatedTarget)
+         },
+         HU = () => {
+           aU(document.activeElement)
+         },
+         sU = {
+           capture: !0,
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22119-L22129` → after: `L503-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L503-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L503-L509) · [Before (L22119-L22129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L22119-L22129)

```diff
-     function qD(DD) {
-       HD() && (VD.push(DD), VD.length > vD && VD.shift());
-       for (const cD of eD) cD.draws++, cD.costMs += DD, cD.maxMs = Math.max(cD.maxMs, DD);
-       if (0 === jD.length) return;
-       const ED = jD;
-       jD = [];
-       for (const cD of ED) try {
-         cD()
-       } catch (aD) {
-         console.warn("[bloxd-previews] an after-draw callback threw", aD)
-       }
+     function hU(UU, pU) {
+       var aU;
+       let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       sU.set(EU, (null !== (aU = sU.get(EU)) && void 0 !== aU ? aU : 0) & ~UU | pU & UU);
+       let XU = 0;
+       for (const cU of sU.values()) XU |= cU;
+       return (0, cU.B)(UU, XU & UU)
```

#### 40. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22132-L22147` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L512) · [Before (L22132-L22147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L22132-L22147)

```diff
-   43416: (DD, ED, aD) => {
-     function cD(DD) {
-       return DD.includes("Leaf Bed")
-     }
- 
-     function mD(DD) {
-       return / Bed(?: Head)?(?:\||$)/.test(DD) && !cD(DD)
-     }
- 
-     function kD(DD) {
-       return DD.includes(" Strongbed")
-     }
- 
-     function TD(DD) {
-       return cD(DD) || mD(DD) || kD(DD)
-     }
+   10752: (UU, pU, aU) => {
```

#### 41. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22159-L22216` → after: `L517-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L517-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/113.js#L517-L519) · [Before (L22159-L22216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/113.js#L22159-L22216)

```diff
-     var cD = aD(43416),
-       mD = aD(10504);
-     let kD = null;
- 
-     function TD() {
-       if (null !== kD) return kD;
-       const DD = [],
-         ED = [],
-         aD = [],
-         TD = [];
-       for (const kD of Object.keys(mD.r))(0, cD.g)(kD) ? DD.push(kD) : (0, cD.o)(kD) && ED.push(kD), (0, cD.k)(kD) && aD.push(kD), (kD.includes(" Bed Head") || kD.includes(" Strongbed Head")) && TD.push(kD);
-       return kD = {
-         leafBeds: DD,
-         woolBeds: ED,
-         strongBeds: aD,
-         beds: [...DD, ...ED, ...aD],
- ... (42 more removed lines; see GitHub link above)
+     var EU = aU(10663);
+     const cU = "Air",
+       XU = new EU.d(cU, 0, "", (0, EU.o)(""))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (209 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L2)

```diff
- export const ids = [114, 298, 317];
+ export const ids = [114, 299];
```

#### 2. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L4)

```diff
-   42464: (DD, ED, aD) => {
+   42670: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L13-L14) · [Before (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L13-L14)

```diff
-       e: () => cD,
-       f: () => mD
+       c: () => EU,
+       e: () => cU
```

#### 4. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L17)

```diff
-   8439: (DD, ED, aD) => {
+   8565: (UU, pU, aU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L20-L24` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L20-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L20-L24) · [Before (L20-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L20-L24)

```diff
-       g: () => nD,
-       j: () => yD,
-       m: () => TD,
-       p: () => SD,
-       r: () => CD
+       e: () => sU,
+       h: () => nU,
+       k: () => dU,
+       n: () => MU,
+       q: () => KU
```

#### 6. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L26-L27) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L26-L27)

```diff
-     var cD = aD(1815),
-       mD = aD(8445);
+     var EU = aU(1846),
+       cU = aU(8573);
```

#### 7. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L32-L33` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L32-L33) · [Before (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L32-L33)

```diff
-       const ED = (0, cD.e)();
-       return ED.gameNameWithVariation !== kD || null === ED.websocketUrl ? null : `${ED.websocketUrl} ${null!==(DD=ED.lobbyName)&&void 0!==DD?DD:""}`
+       const pU = (0, EU.b)();
+       return pU.gameNameWithVariation !== XU || null === pU.websocketUrl ? null : `${pU.websocketUrl} ${null!==(UU=pU.lobbyName)&&void 0!==UU?UU:""}`
```

#### 8. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L57` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L63) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L57)

```diff
-       const CD = (0, mD.m)(DD, {}),
+       const KU = (0, cU.l)(UU, {}),
```

#### 9. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L60-L66` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L66-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L66-L68) · [Before (L60-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L60-L66)

```diff
-         VD = JSON.stringify(null !== (kD = CD.around) && void 0 !== kD ? kD : null),
-         eD = function(DD) {
-           var ED;
-           const aD = null === (ED = (0, mD.m)(DD, null)) || void 0 === ED ? void 0 : ED.leaderboard;
-           return "string" === typeof aD ? aD : ""
-         }(FD),
-         bD = null !== (yD = vD.get(eD)) && void 0 !== yD ? yD : nD;
+         CU = JSON.stringify(null !== (XU = KU.around) && void 0 !== XU ? XU : null),
+         rU = AU(VU),
+         TU = null !== (nU = HU.get(rU)) && void 0 !== nU ? nU : sU;
```

#### 10. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L91` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L93) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L91)

```diff
-   42470: (DD, ED, aD) => {
+   42673: (UU, pU, aU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L93-L94` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L95-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L95-L96) · [Before (L93-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L93-L94)

```diff
-       b: () => sD,
-       f: () => nD
+       e: () => hU,
+       g: () => sU
```

#### 12. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L96-L97` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L98-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L98-L99) · [Before (L96-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L96-L97)

```diff
-     var cD = aD(6974),
-       mD = aD(6978);
+     var EU = aU(7096),
+       cU = aU(7104);
```

#### 13. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L102-L104` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L104-L106) · [Before (L102-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L102-L104)

```diff
-       const ED = DD.startsWith(mD.l),
-         aD = DD.startsWith(mD.n),
-         [cD, kD = cD, TD = cD] = (ED ? DD.slice(mD.l.length) : aD ? DD.slice(mD.n.length) : DD).split(mD.k);
+       const pU = UU.startsWith(cU.o),
+         aU = UU.startsWith(cU.q),
+         [EU, XU = EU, dU = EU] = (pU ? UU.slice(cU.o.length) : aU ? UU.slice(cU.q.length) : UU).split(cU.l);
```

#### 14. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L115` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L117) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L115)

```diff
-       return TD ??= aD.e(0).then((() => aD(45416))).then((DD => {
+       return dU ??= aU.e(0).then((() => aU(45597))).then((UU => {
```

#### 15. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L122-L123` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L124-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L124-L125) · [Before (L122-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L122-L123)

```diff
-           codes: (0, mD.x)(ED, cD + 1),
-           pool: aD.split(mD.q).map(vD)
+           codes: (0, cU.H)(pU, EU + 1),
+           pool: aU.split(cU.y).map(HU)
```

#### 16. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L131` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L133) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L131)

```diff
-       const ED = null === kD ? void 0 : (0, cD.d)(DD),
+       const pU = null === XU ? void 0 : (0, EU.e)(UU),
```

#### 17. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L136` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L138) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L136)

```diff
-   42492: (DD, ED, aD) => {
+   42707: (UU, pU, aU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L138-L139` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L140-L141) · [Before (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L138-L139)

```diff
-       b: () => vD,
-       f: () => TD
+       d: () => sU,
+       h: () => HU
```

#### 19. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L141` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L143) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L141)

```diff
-     var cD = aD(6978);
+     var EU = aU(7104);
```

#### 20. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L146` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L158) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L146)

```diff
-       return kD ??= aD.e(311).then((() => aD(42323))).then((DD => {
+       return XU ??= aU.e(312).then((() => aU(42538))).then((UU => {
```

#### 21. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L152-L160` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L164) · [Before (L152-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L152-L160)

```diff
-         mD = function(DD, ED, aD) {
-           const mD = new Set,
-             kD = (0, cD.w)(ED);
-           let TD = 0;
-           for (const [cD, vD] of DD.entries()) cD === kD[TD] ? TD++ : mD.add(vD);
-           if ("" !== aD)
-             for (const vD of aD.split(cD.q)) mD.add(vD);
-           return mD
-         }(ED.split(cD.q), aD, kD)
+         cU = dU(pU.split(EU.y), aU, XU)
```

#### 22. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L171` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L175) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L171)

```diff
-   8445: (DD, ED, aD) => {
+   8573: (UU, pU, aU) => {
```

#### 23. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L174-L177` → after: `L178-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L178-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L178-L181) · [Before (L174-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L174-L177)

```diff
-       e: () => CD,
-       i: () => yD,
-       m: () => ID,
-       n: () => uD
+       g: () => MU,
+       h: () => AU,
+       l: () => DU,
+       m: () => vU
```

#### 24. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L179-L180` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L183-L184) · [Before (L179-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L179-L180)

```diff
-     var cD = aD(4700),
-       mD = aD(148);
+     var EU = aU(4816),
+       cU = aU(153);
```

#### 25. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L183` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L187) · [Before (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L183)

```diff
-       vD = 2 * cD.i + 1,
+       HU = 2 * EU.j + 1,
```

#### 26. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L193` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L197) · [Before (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L193)

```diff
-         return aD && "object" === typeof aD ? aD : ED
+         return aU && "object" === typeof aU ? aU : pU
```

#### 27. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L195` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L199) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L195)

```diff
-         return void 0 !== aD && console.error(`Couldn't parse ${aD}`, cD), ED
+         return void 0 !== aU && console.error(`Couldn't parse ${aU}`, EU), pU
```

#### 28. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L205-L207` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L209-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L209-L211) · [Before (L205-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L205-L207)

```diff
-       return null !== ED && void 0 !== ED ? ED : {
-         status: null !== (aD = DD.status) && void 0 !== aD ? aD : "loading",
-         entries: null !== (cD = DD.entries) && void 0 !== cD ? cD : []
+       return null !== pU && void 0 !== pU ? pU : {
+         status: null !== (aU = UU.status) && void 0 !== aU ? aU : "loading",
+         entries: null !== (EU = UU.entries) && void 0 !== EU ? EU : []
```

#### 29. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L212` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L216) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L212)

```diff
-       return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? DD : ED
+       return "number" === typeof UU && Number.isFinite(UU) && UU > 0 ? UU : pU
```

#### 30. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L233-L327` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L237) · [Before (L233-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L233-L327)

```diff
-       DD.setTransform(1, 0, 0, 1, 0, 0), DD.fillStyle = mD.w.defaultNameTagBackground, DD.fillRect(0, 0, ED, aD), DD.scale(ED / TD.layoutWidth, aD / TD.layoutHeight), DD.translate((TD.layoutWidth - kD) / 2, 0),
-         function(DD, ED, aD, kD) {
-           var TD, ID, uD, yD;
-           const {
-             top: SD,
-             around: CD,
-             showPlayerText: FD,
-             localPlayerDbId: eD
-           } = aD, {
-             whiteUiText: bD,
-             grayUiText: WD,
-             yellowUiText: wD
-           } = mD.w;
-           DD.textBaseline = "middle";
-           const MD = function(ED, aD, cD, mD, kD, TD) {
-               let vD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
- ... (79 more removed lines; see GitHub link above)
+       UU.setTransform(1, 0, 0, 1, 0, 0), UU.fillStyle = cU.y.defaultNameTagBackground, UU.fillRect(0, 0, pU, aU), UU.scale(pU / EU.layoutWidth, aU / EU.layoutHeight), UU.translate((EU.layoutWidth - XU) / 2, 0), rU(UU, dU, HU, EU.layoutHeight)
```

#### 31. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L344` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L350) · [Before (L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L344)

```diff
-   42402: (DD, ED, aD) => {
+   42612: (UU, pU, aU) => {
```

#### 32. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L346-L349` → after: `L352-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L352-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L352-L355) · [Before (L346-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L346-L349)

```diff
-       b: () => MD,
-       e: () => tD,
-       h: () => KD,
-       l: () => HD
+       c: () => WU,
+       d: () => PU,
+       f: () => IU,
+       i: () => ZU
```

#### 33. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L351-L368` → after: `L357-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L357-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L357-L374) · [Before (L351-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L351-L368)

```diff
-     var cD = aD(42405),
-       mD = aD(11471),
-       kD = aD(11566),
-       TD = aD(42412),
-       vD = aD(42420),
-       nD = aD(42427),
-       sD = aD(11944),
-       ID = aD(12081),
-       uD = aD(42430),
-       yD = aD(12322),
-       SD = aD(11319),
-       CD = aD(12606),
-       FD = aD(42432),
-       jD = aD(42437),
-       VD = aD(12631),
-       eD = aD(42441),
- ... (2 more removed lines; see GitHub link above)
+     var EU = aU(42620),
+       cU = aU(11620),
+       XU = aU(11708),
+       dU = aU(42627),
+       HU = aU(42630),
+       sU = aU(42637),
+       hU = aU(12067),
+       DU = aU(12204),
+       vU = aU(42643),
+       AU = aU(12446),
+       nU = aU(11465),
+       MU = aU(12744),
+       KU = aU(42645),
+       VU = aU(42648),
+       bU = aU(12764),
+       CU = aU(42652),
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L370-L374` → after: `L376-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L376-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L376-L380) · [Before (L370-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L370-L374)

```diff
-         redTeam: kD.e,
-         blueTeam: jD.c,
-         greenTeam: bD.g,
-         yellowTeam: VD.e,
-         cyanTeam: nD.e,
+         redTeam: XU.d,
+         blueTeam: VU.f,
+         greenTeam: rU.f,
+         yellowTeam: bU.i,
+         cyanTeam: sU.h,
```

#### 35. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L376` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L382) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L376)

```diff
-         pinkTeam: ID.g,
+         pinkTeam: DU.c,
```

#### 36. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L378-L383` → after: `L384-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L384-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L384-L389) · [Before (L378-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L378-L383)

```diff
-         blackTeam: FD.e,
-         orangeTeam: eD.h,
-         lilacTeam: TD.g,
-         purpleTeam: yD.h,
-         magentaTeam: vD.d,
-         brownTeam: cD.f,
+         blackTeam: KU.g,
+         orangeTeam: CU.f,
+         lilacTeam: dU.f,
+         purpleTeam: AU.e,
+         magentaTeam: HU.f,
+         brownTeam: EU.h,
```

#### 37. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L385-L386` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L391-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L391-L392) · [Before (L385-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L385-L386)

```diff
-         lightGrayTeam: sD.i,
-         lightBlueTeam: CD.h
+         lightGrayTeam: hU.f,
+         lightBlueTeam: MU.g
```

#### 38. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L391` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L397) · [Before (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L391)

```diff
-       return `team-${DD.iconName}`
+       return `team-${UU.iconName}`
```

#### 39. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L396` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L402) · [Before (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L396)

```diff
-         ED = WD.w[QD];
+         pU = TU.y[xU];
```

#### 40. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L420` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L426) · [Before (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L420)

```diff
-       return "string" === typeof DD && ND && null !== (ED = PD.get(DD.toLowerCase())) && void 0 !== ED ? ED : null
+       return "string" === typeof UU && RU && null !== (pU = lU.get(UU.toLowerCase())) && void 0 !== pU ? pU : null
```

#### 41. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L429` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L435) · [Before (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L429)

```diff
-   42392: (DD, ED, aD) => {
+   42599: (UU, pU, aU) => {
```

#### 42. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L433-L435` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L440-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L440-L441) · [Before (L433-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L433-L435)

```diff
-       k: () => yD,
-       n: () => uD,
-       r: () => SD
+       i: () => vU,
+       l: () => nU
```

#### 43. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L437-L440` → after: `L443-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L443-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L443-L446) · [Before (L437-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L437-L440)

```diff
-     var cD = aD(12732),
-       mD = aD(10491),
-       kD = aD(42397),
-       TD = aD(1925);
+     var EU = aU(12865),
+       cU = aU(10591),
+       XU = aU(42606),
+       dU = aU(1942);
```

#### 44. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L447` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L453) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L447)

```diff
-         path: "string" === typeof cD ? cD : cD.join(" ")
+         path: "string" === typeof EU ? EU : EU.join(" ")
```

#### 45. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L451` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L457) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L451)

```diff
-       ["trophy", vD(cD.g)]
+       ["trophy", HU(EU.f)]
```

#### 46. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L456` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L462) · [Before (L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L456)

```diff
-       return null !== (ED = nD.get(DD)) && void 0 !== ED ? ED : null
+       return null !== (pU = sU.get(UU)) && void 0 !== pU ? pU : null
```

#### 47. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L458` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L464) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L458)

```diff
-     const ID = new Set(mD.d.filter((DD => DD !== kD.i)));
+     const DU = new Set(cU.c.filter((UU => UU !== XU.g)));
```

#### 48. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L465` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L471) · [Before (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L465)

```diff
-       return void 0 !== (0, TD.j)("brands") && void 0 !== (0, TD.j)("solid")
+       return void 0 !== (0, dU.h)("brands") && void 0 !== (0, dU.h)("solid")
```

#### 49. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L469` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L475) · [Before (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L469)

```diff
-       const ED = (0, TD.g)(DD, (0, TD.m)(DD));
+       const pU = (0, dU.f)(UU, (0, dU.i)(UU));
```

#### 50. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L473` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L479) · [Before (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L473)

```diff
-   42472: (DD, ED, aD) => {
+   42680: (UU, pU, aU) => {
```

#### 51. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L476` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L482) · [Before (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L476)

```diff
-       d: () => nD,
+       g: () => sU,
```

#### 52. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L478` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L484) · [Before (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L478)

```diff
-       i: () => sD
+       l: () => hU
```

#### 53. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L480` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L486) · [Before (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L480)

```diff
-     var cD = aD(2779);
+     var EU = aU(2770);
```

#### 54. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L494` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L500) · [Before (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L494)

```diff
-       mD = DD, kD++, (0, cD.e)();
+       cU = UU, XU++, (0, EU.c)();
```

#### 55. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L502` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L508) · [Before (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L502)

```diff
-   42490: (DD, ED, aD) => {
+   42700: (UU, pU, aU) => {
```

#### 56. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L504-L505` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L510-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L510-L511) · [Before (L504-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L504-L505)

```diff
-       d: () => TD,
-       f: () => vD
+       b: () => dU,
+       c: () => HU
```

#### 57. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L507` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L513) · [Before (L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L507)

```diff
-     var cD = aD(42492);
+     var EU = aU(42707);
```

#### 58. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L512` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L518) · [Before (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L512)

```diff
-       return mD ??= aD.e(87).then((() => aD(45422))).catch((DD => {
+       return cU ??= aU.e(87).then((() => aU(45602))).catch((UU => {
```

#### 59. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L518` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L524) · [Before (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L518)

```diff
-       return kD ??= Promise.all([TD(), (0, cD.f)()]).then((DD => {
+       return XU ??= Promise.all([dU(), (0, EU.h)()]).then((UU => {
```

#### 60. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L526` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L532) · [Before (L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L526)

```diff
-   42456: (DD, ED, aD) => {
+   42668: (UU, pU, aU) => {
```

#### 61. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L529-L530` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L536) · [Before (L529-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L529-L530)

```diff
-       d: () => FE,
-       h: () => OD,
+       f: () => ap,
```

#### 62. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L532-L537` → after: `L538-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L538-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L538-L543) · [Before (L532-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L532-L537)

```diff
-       l: () => TE,
-       n: () => EE,
-       q: () => aE,
-       s: () => WE,
-       v: () => dD,
-       z: () => gD
+       k: () => Dp,
+       o: () => Xp,
+       p: () => dp,
+       t: () => Fp,
+       x: () => Ep,
+       y: () => Up
```

#### 63. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L539-L553` → after: `L545-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L545-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L545-L559) · [Before (L539-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L539-L553)

```diff
-     var cD = aD(8619),
-       mD = aD(10494),
-       kD = aD(42464),
-       TD = aD(42470),
-       vD = aD(40103),
-       nD = aD(6974),
-       sD = aD(6970),
-       ID = aD(1925),
-       uD = aD(42388),
-       yD = aD(104),
-       SD = aD(1572),
-       CD = aD(42402),
-       FD = aD(42472),
-       jD = aD(148),
-       VD = aD(42479);
+     var EU = aU(8705),
+       cU = aU(10594),
+       XU = aU(42670),
+       dU = aU(42673),
+       HU = aU(40373),
+       sU = aU(7096),
+       hU = aU(7092),
+       DU = aU(1942),
+       vU = aU(42591),
+       AU = aU(106),
+       nU = aU(1639),
+       MU = aU(42612),
+       KU = aU(42680),
+       VU = aU(153),
+       bU = aU(42682);
```

#### 64. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L568` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L574) · [Before (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L568)

```diff
-       AD = new RegExp(`[${MD.rest.map((DD=>{let[ED,aD]=DD;return`\\u{${ED.toString(16)}}-\\u{${aD.toString(16)}}`})).join("")}]`, "u");
+       qU = new RegExp(`[${WU.rest.map((UU=>{let[pU,aU]=UU;return`\\u{${pU.toString(16)}}-\\u{${aU.toString(16)}}`})).join("")}]`, "u");
```

#### 65. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L572` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L578) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L572)

```diff
-         console.warn(`[bloxd-wasm-client] the text font's ${DD} file did not load`, ED)
+         console.warn(`[bloxd-wasm-client] the text font's ${UU} file did not load`, pU)
```

#### 66. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L579-L582` → after: `L585-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L585-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L585-L605) · [Before (L579-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L579-L582)

```diff
-     var HD = aD(42490),
-       QD = aD(13044),
-       rD = aD(12424),
-       qD = aD(12614),
+ 
+     function ZU(UU, pU, aU) {
+       for (const EU of RU) aU.drawsWithout(EU, UU) && FU.add(EU);
+       !pU || IU || PU.has(UU) || (PU.add(UU), PU.size > 64 && (PU.clear(), IU = !0))
+     }
+ 
+     function xU(UU) {
+       return FU.has(UU)
+     }
+ 
+     function zU(UU) {
+       if (IU) return !0;
+       const pU = UU.flatMap((UU => null === UU ? [] : [(0, VU.qc)(UU)]));
+       for (const aU of PU)
+         for (const UU of pU)
+           if (aU.includes(UU)) return !0;
+ ... (5 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L584-L587` → after: `L607-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L607-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L607-L611) · [Before (L584-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L584-L587)

```diff
-       JD = aD(12879),
-       RD = aD(12892),
-       XD = aD(12912),
-       oD = aD(42392);
+       LU = aU(12888),
+       GU = aU(13014),
+       SU = aU(13036),
+       iU = aU(13057),
+       jU = aU(42599);
```

#### 68. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L589` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L613) · [Before (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L589)

```diff
-         youtube: QD.f,
+         youtube: uU.d,
```

#### 69. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L591` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L615) · [Before (L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L591)

```diff
-         sparkle: qD.g,
+         sparkle: NU.d,
```

#### 70. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L594` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L618) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L594)

```diff
-         wrench: RD.f,
+         wrench: SU.d,
```

#### 71. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L596` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L620) · [Before (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L596)

```diff
-         ...CD.b
+         ...MU.c
```

#### 72. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L600` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L624) · [Before (L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L600)

```diff
-         return [ED, (0, oD.e)(aD)]
+         return [pU, (0, jU.c)(aU)]
```

#### 73. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L631` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L660) · [Before (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L631)

```diff
-     }(0, CD.l)((() => {
+     }(0, MU.i)((() => {
```

#### 74. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L633-L637` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L662-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L662-L663) · [Before (L633-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L633-L637)

```diff
-     })), (0, ID.q)((() => {
-       (function() {
-         const DD = iD;
-         return iD = !1, DD
-       })() && dD(!1)
+     })), (0, DU.o)((() => {
+       JU() && Ep(!1)
```

#### 75. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L645` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L671) · [Before (L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L645)

```diff
-           this.latin = new FontFace(eD, `url(${(0,VD.e)()}) format("woff2")`, {
+           this.latin = new FontFace(CU, `url(${(0,bU.e)()}) format("woff2")`, {
```

#### 76. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L650` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L676) · [Before (L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L650)

```diff
-           const DD = new FontFace(eD, `url(${(0,VD.h)()}) format("woff2")`, {
+           const UU = new FontFace(CU, `url(${(0,bU.h)()}) format("woff2")`, {
```

#### 77. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L671` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L697) · [Before (L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L671)

```diff
-         await this.load(), this.loadFor(DD), await document.fonts.load(`16px '${eD}'`, DD).catch((ED => {
+         await this.load(), this.loadFor(UU), await document.fonts.load(`16px '${CU}'`, UU).catch((pU => {
```

#### 78. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L679-L681` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L705) · [Before (L679-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L679-L681)

```diff
-       dD(function(DD) {
-         return GD.has(DD)
-       }(DD))
+       Ep(xU(UU))
```

#### 79. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L691-L699` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L715) · [Before (L691-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L691-L699)

```diff
-       YD = DD,
-         function(DD) {
-           if (KD) return !0;
-           const ED = DD.flatMap((DD => null === DD ? [] : [(0, jD.gc)(DD)]));
-           for (const aD of tD)
-             for (const DD of ED)
-               if (aD.includes(DD)) return !0;
-           return !1
-         }([ED, DD]) && dD()
+       mU = UU, zU([pU, UU]) && Ep()
```

#### 80. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L719` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L735) · [Before (L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L719)

```diff
-       const mD = aD ? `${DD}#${aD.join(",")}` : DD,
+       const cU = aU ? `${UU}#${aU.join(",")}` : UU,
```

#### 81. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L723` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L739) · [Before (L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L723)

```diff
-         image: null !== (cD = kE.get(mD)) && void 0 !== cD ? cD : null
+         image: null !== (EU = hp.get(cU)) && void 0 !== EU ? EU : null
```

#### 82. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L732-L739` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L748) · [Before (L732-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L732-L739)

```diff
-           return function(DD, ED) {
-             let [aD, cD, mD] = ED;
-             const kD = (0, uD.g)(DD.width, DD.height),
-               {
-                 canvas: TD
-               } = kD;
-             return kD.drawImage(DD, 0, 0), kD.globalCompositeOperation = "multiply", kD.fillStyle = `rgb(${aD}, ${cD}, ${mD})`, kD.fillRect(0, 0, TD.width, TD.height), kD.globalCompositeOperation = "destination-in", kD.drawImage(DD, 0, 0), TD
-           }(cD, aD)
+           return Ap(EU, aU)
```

#### 83. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L746` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L755) · [Before (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L746)

```diff
-         console.warn(`[bloxd-wasm-client] text icon ${DD} did not load`, ED), mE.get(mD) === TD && (mE.delete(mD), CE(), kE.delete(mD), null !== TD.image && dD(!1))
+         console.warn(`[bloxd-wasm-client] text icon ${UU} did not load`, pU), sp.get(cU) === dU && (sp.delete(cU), rp(), hp.delete(cU), null !== dU.image && Ep(!1))
```

#### 84. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L749` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L767) · [Before (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L749)

```diff
-     const nE = new Set(cD.e),
+     const np = new Set(EU.c),
```

#### 85. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L765` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L783) · [Before (L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L765)

```diff
-       (0, HD.f)().catch((() => {}))
+       (0, BU.c)().catch((() => {}))
```

#### 86. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L769` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L787) · [Before (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L769)

```diff
-       return nE.has(DD) ? vE(`icon:${DD}`, (async () => {
+       return np.has(UU) ? vp(`icon:${UU}`, (async () => {
```

#### 87. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L771` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L789) · [Before (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L771)

```diff
-         return null !== (ED = null === (aD = (0, FD.h)()) || void 0 === aD ? void 0 : aD.textureUrl(DD)) && void 0 !== ED ? ED : (await (0, HD.d)()).ingameIconUrl(DD)
+         return null !== (pU = null === (aU = (0, KU.h)()) || void 0 === aU ? void 0 : aU.textureUrl(UU)) && void 0 !== pU ? pU : (await (0, BU.b)()).ingameIconUrl(UU)
```

#### 88. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L776` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L794) · [Before (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L776)

```diff
-         load: sD.f
+         load: hU.d
```

#### 89. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L780` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L798) · [Before (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L780)

```diff
-         load: TD.f
+         load: dU.g
```

#### 90. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L800` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L833) · [Before (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L800)

```diff
-       shownPlayerName: DD => (0, SD.f)(DD, hD.hiddenNames),
+       shownPlayerName: UU => (0, nU.d)(UU, gU.hiddenNames),
```

#### 91. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L802-L803` → after: `L835-L836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L835-L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L835-L836) · [Before (L802-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L802-L803)

```diff
-         const aD = "object" === typeof ED && null !== ED ? ED : void 0;
-         return hD.translate(DD, (0, SD.i)(aD, hD.hiddenNames))
+         const aU = "object" === typeof pU && null !== pU ? pU : void 0;
+         return gU.translate(UU, (0, nU.g)(aU, gU.hiddenNames))
```

#### 92. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L809` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L842) · [Before (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L809)

```diff
-         const cD = (0, nD.d)(DD),
+         const aU = (0, sU.e)(UU),
```

#### 93. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L812` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L845) · [Before (L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L812)

```diff
-         const uD = (0, kD.e)(ID);
+         const DU = (0, XU.c)(EU);
```

#### 94. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L815-L829` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L848-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L848-L849) · [Before (L815-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L815-L829)

```diff
-           const cD = (0, TD.b)(DD);
-           if (void 0 !== cD && !cD.pane) return function(DD, ED) {
-             const cD = Math.min(256, Math.max(1, Math.round(ED)));
-             return vE(`block:${cD}|${DD}`, (async () => {
-               const {
-                 wasmIconQueries: ED
-               } = await Promise.all([aD.e(103), aD.e(264)]).then((() => aD(45201))), mD = await ED.blockIcon({
-                 name: DD,
-                 size: cD,
-                 lineWidth: 1
-               });
-               if ("" === mD) throw new Error("the page's item tables or the block atlas did not load");
-               return mD
-             }))
-           }(DD, ED)
+           const aU = (0, dU.e)(UU);
+           if (void 0 !== aU && !aU.pane) return Rp(UU, pU)
```

#### 95. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L832` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L852) · [Before (L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L832)

```diff
-         const yD = (0, sD.b)(DD);
+         const vU = (0, hU.c)(UU);
```

#### 96. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L834-L836` → after: `L854-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L854-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L854-L856) · [Before (L834-L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L834-L836)

```diff
-         const SD = void 0 !== cD && "GrayscaleArmour" === (0, vD.itemTypeOf)(cD) || Object.hasOwn(mD.d, DD),
-           CD = null !== yD && void 0 !== yD ? yD : DD;
-         return vE(`item:${CD}`, (async () => {
+         const AU = void 0 !== aU && "GrayscaleArmour" === (0, HU.itemTypeOf)(aU) || Object.hasOwn(cU.b, UU),
+           nU = null !== vU && void 0 !== vU ? vU : UU;
+         return vp(`item:${nU}`, (async () => {
```

#### 97. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L839-L841` → after: `L859-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L859-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L859-L861) · [Before (L839-L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L839-L841)

```diff
-             cD = await (0, HD.f)();
-           return null !== (DD = null !== (ED = null === aD || void 0 === aD ? void 0 : aD.textureUrl(CD)) && void 0 !== ED ? ED : cD.itemSpriteUrl(CD)) && void 0 !== DD ? DD : cD.notFoundUrl()
-         }), SD ? (0, mD.f)(DD) : void 0)
+             EU = await (0, BU.c)();
+           return null !== (UU = null !== (pU = null === aU || void 0 === aU ? void 0 : aU.textureUrl(nU)) && void 0 !== pU ? pU : EU.itemSpriteUrl(nU)) && void 0 !== UU ? UU : EU.notFoundUrl()
+         }), AU ? (0, cU.c)(UU) : void 0)
```

#### 98. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L847-L848` → after: `L867-L868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L867-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L867-L868) · [Before (L847-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L847-L848)

```diff
-         const aD = (0, oD.r)(DD);
-         return aD ? (xD.set(DD, aD), aD) : ((0, oD.k)() ? zD.has(DD) || (zD.add(DD), console.warn(`[bloxd-wasm-client] unknown rank icon "${DD}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : iD = !0, null)
+         const aU = (0, jU.l)(UU);
+         return aU ? (QU.set(UU, aU), aU) : ((0, jU.h)() ? yU.has(UU) || (yU.add(UU), console.warn(`[bloxd-wasm-client] unknown rank icon "${UU}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : tU = !0, null)
```

#### 99. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L850` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L870) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L850)

```diff
-       isItemName: DD => void 0 !== (0, nD.d)(DD),
+       isItemName: UU => void 0 !== (0, sU.e)(UU),
```

#### 100. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L855-L858` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L875) · [Before (L855-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L855-L858)

```diff
-         ! function(DD, ED, aD) {
-           for (const cD of ND) aD.drawsWithout(cD, DD) && GD.add(cD);
-           !ED || KD || tD.has(DD) || (tD.add(DD), tD.size > 64 && (tD.clear(), KD = !0))
-         }(DD, ED, DE)
+         ZU(UU, pU, cp)
```

#### 101. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L862` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L879) · [Before (L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L862)

```diff
-   42479: (DD, ED, aD) => {
+   42682: (UU, pU, aU) => {
```

#### 102. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L864` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L881) · [Before (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L864)

```diff
-       return aD(42483)
+       return aU(42688)
```

#### 103. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L868` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L885) · [Before (L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L868)

```diff
-       return aD(42487)
+       return aU(42693)
```

#### 104. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L880` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L897) · [Before (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L880)

```diff
-   42379: (DD, ED, aD) => {
+   42582: (UU, pU, aU) => {
```

#### 105. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L882` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L899) · [Before (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L882)

```diff
-       b: () => cD
+       d: () => EU
```

#### 106. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L891` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L908) · [Before (L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L891)

```diff
-   42386: (DD, ED, aD) => {
+   42588: (UU, pU, aU) => {
```

#### 107. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L893-L894` → after: `L910-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L910-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L910-L911) · [Before (L893-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L893-L894)

```diff
-       b: () => UE,
-       d: () => JE,
+       e: () => la,
+       f: () => ha,
```

#### 108. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L897-L900` → after: `L914-L917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L914-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L914-L917) · [Before (L897-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L897-L900)

```diff
-     var cD = aD(42448),
-       mD = aD(8439),
-       kD = aD(2381),
-       TD = aD(42388);
+     var EU = aU(42664),
+       cU = aU(8565),
+       XU = aU(2387),
+       dU = aU(42591);
```

#### 109. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L924-L928` → after: `L937-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L937-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L937-L941) · [Before (L924-L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L924-L928)

```diff
-     var ID = aD(409),
-       uD = aD(442),
-       yD = aD(2952),
-       SD = aD(2943),
-       CD = aD(42392);
+     var hU = aU(428),
+       DU = aU(467),
+       vU = aU(2962),
+       AU = aU(2960),
+       nU = aU(42599);
```

#### 110. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L941` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L954) · [Before (L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L941)

```diff
-       return (0, yD.o)(DD.size, DD.face)
+       return (0, vU.j)(UU.size, UU.face)
```

#### 111. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L949-L950` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L962-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L962-L963) · [Before (L949-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L949-L950)

```diff
-       const aD = "number" === typeof DD ? DD : "string" === typeof DD ? Number(DD.replace("px", "")) : NaN;
-       return Number.isFinite(aD) && aD > 0 ? aD : ED
+       const aU = "number" === typeof UU ? UU : "string" === typeof UU ? Number(UU.replace("px", "")) : NaN;
+       return Number.isFinite(aU) && aU > 0 ? aU : pU
```

#### 112. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L954` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L967) · [Before (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L954)

```diff
-       return eD(DD) ? DD : void 0
+       return bU(UU) ? UU : void 0
```

#### 113. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L958-L959` → after: `L971-L972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L971-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L971-L972) · [Before (L958-L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L958-L959)

```diff
-       const ED = "number" === typeof DD ? ID.y[DD] : DD;
-       return "string" === typeof ED && Object.hasOwn(ID.n, ED) ? ID.n[ED] : void 0
+       const pU = "number" === typeof UU ? hU.p[UU] : UU;
+       return "string" === typeof pU && Object.hasOwn(hU.f, pU) ? hU.f[pU] : void 0
```

#### 114. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L963` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L976) · [Before (L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L963)

```diff
-       return "string" === typeof DD ? DD : eD(DD) ? "string" === typeof DD.translationKey ? ED.translate(DD.translationKey, DD.params).map((DD => "string" === typeof DD ? DD : DD.icon)).join("") : "string" === typeof DD.entityName ? ED.shownPlayerName(DD.entityName) : "" : void 0 … [truncated]
+       return "string" === typeof UU ? UU : bU(UU) ? "string" === typeof UU.translationKey ? pU.translate(UU.translationKey, UU.params).map((UU => "string" === typeof UU ? UU : UU.icon)).join("") : "string" === typeof UU.entityName ? pU.shownPlayerName(UU.entityName) : "" : void 0 … [truncated]
```

#### 115. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L984-L985` → after: `L997-L998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L997-L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L997-L998) · [Before (L984-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L984-L985)

```diff
-             colour: (0, uD.rc)(DD),
-             opacity: (0, yD.h)(null === DD || void 0 === DD ? void 0 : DD.opacity)
+             colour: (0, DU.zc)(UU),
+             opacity: (0, vU.f)(null === UU || void 0 === UU ? void 0 : UU.opacity)
```

#### 116. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L989` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1002) · [Before (L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L989)

```diff
-         if (eD(ID) && (0, uD.Lb)(ID)) {
+         if (bU(AU) && (0, DU.Yb)(AU)) {
```

#### 117. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L994` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1007) · [Before (L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L994)

```diff
-             ...(0, yD.y)(DD, ED)
+             ...(0, vU.t)(UU, pU)
```

#### 118. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L999-L1000` → after: `L1012-L1013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1012-L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1012-L1013) · [Before (L999-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L999-L1000)

```diff
-         eD(ID) && (0, uD.Hb)(ID) ? (DD = aD.keyBindingText(String(ID.action)), SD = WD(ID.style)) : eD(ID) && "str" in ID ? (DD = ID.str, SD = WD(ID.style)) : (DD = ID, SD = eD(ID) && "entityName" in ID ? {
-           color: (0, uD.rc)(WD(ID.style))
+         bU(AU) && (0, DU.Wb)(AU) ? (UU = aU.keyBindingText(String(AU.action)), nU = rU(AU.style)) : bU(AU) && "str" in AU ? (UU = AU.str, nU = rU(AU.style)) : (UU = AU, nU = bU(AU) && "entityName" in AU ? {
+           color: (0, DU.zc)(rU(AU.style))
```

#### 119. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1003` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1016) · [Before (L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1003)

```diff
-           jD = null !== (TD = (0, uD.rc)(SD)) && void 0 !== TD ? TD : cD,
+           VU = null !== (dU = (0, DU.zc)(nU)) && void 0 !== dU ? dU : EU,
```

#### 120. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1008` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1021) · [Before (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1008)

```diff
-           wD = (0, yD.h)(null === (sD = SD) || void 0 === sD ? void 0 : sD.opacity);
+           WU = (0, vU.f)(null === (hU = nU) || void 0 === hU ? void 0 : hU.opacity);
```

#### 121. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1055-L1058` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1073) · [Before (L1055-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1055-L1058)

```diff
-       return "icon" === DD.kind ? DD.size : "bar" === DD.kind ? DD.width : "rank" === DD.kind ? DD.rank.icon === ID.p ? SD.d + FD.HORIZONTAL_PADDING : function(DD, ED) {
-         const aD = ED.rankIcon(DD.rank.icon);
-         return aD ? jD * (aD.width / aD.height) : jD
-       }(DD, aD) + FD.HORIZONTAL_PADDING : (aD.glyphsShown(DD.text), ED.font = VD(DD), ED.measureText(DD.text).width)
+       return "icon" === UU.kind ? UU.size : "bar" === UU.kind ? UU.width : "rank" === UU.kind ? UU.rank.icon === hU.i ? AU.c + MU.HORIZONTAL_PADDING : FU(UU, aU) + MU.HORIZONTAL_PADDING : (aU.glyphsShown(UU.text), pU.font = VU(UU), pU.measureText(UU.text).width)
```

#### 122. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1098-L1099` → after: `L1113-L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1113-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1113-L1114) · [Before (L1098-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1098-L1099)

```diff
-           vD = null !== (sD = DD.opacity) && void 0 !== sD ? sD : 1,
-           nD = (0, CD.h)(DD.icon);
+           HU = null !== (hU = UU.opacity) && void 0 !== hU ? hU : 1,
+           sU = (0, nU.e)(UU.icon);
```

#### 123. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1101-L1102` → after: `L1116-L1117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1116-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1116-L1117) · [Before (L1101-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1101-L1102)

```diff
-         if (nD) return JD(nD, ED, cD, DD.size, null !== (uD = DD.colour) && void 0 !== uD ? uD : "white", vD, mD), DD.size;
-         if ((0, CD.n)(DD.icon, kD.isItemName)) {
+         if (sU) return LU(sU, pU, EU, UU.size, null !== (DU = UU.colour) && void 0 !== DU ? DU : "white", HU, cU), UU.size;
+         if ((0, nU.i)(UU.icon, XU.isItemName)) {
```

#### 124. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1105` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1120) · [Before (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1105)

```diff
-           if (aD) JD(aD, ED, cD, DD.size, null !== (eD = DD.colour) && void 0 !== eD ? eD : "white", vD, mD);
+           if (aU) LU(aU, pU, EU, UU.size, null !== (AU = UU.colour) && void 0 !== AU ? AU : "white", HU, cU);
```

#### 125. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1117` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1132) · [Before (L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1117)

```diff
-       if ("bar" === DD.kind) return (0, yD.s)(mD, DD.bar, {
+       if ("bar" === UU.kind) return (0, vU.n)(cU, UU.bar, {
```

#### 126. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1124-L1140` → after: `L1139-L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1139-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1139-L1140) · [Before (L1124-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1124-L1140)

```diff
-         const TD = null !== vD && void 0 !== vD ? vD : tD(DD, mD, kD);
-         return function(DD, ED, aD, cD, mD, kD, TD) {
-           var vD, nD;
-           const {
-             rank: sD
-           } = DD;
-           if (sD.icon === ID.p) return void(0, SD.f)(kD, ED, aD, cD, mD, ((DD, ED, aD, cD, mD, TD) => {
-             RD(kD, DD, ED, aD, cD, mD, TD)
-           }));
-           kD.fillStyle = sD.mainRGB, kD.fillRect(ED, aD, cD, mD);
-           const uD = TD.rankIcon(sD.icon);
-           if (!uD) return;
-           const yD = jD / uD.height,
-             CD = ED + (cD - uD.width * yD) / 2,
-             FD = aD + (mD - jD) / 2;
-           RD(kD, new Path2D(uD.path), CD, FD, yD, (null === (vD = sD.nameTag) || void 0 === vD ? void 0 : vD.iconRGB) || "white", (null === (nD = sD.nameTag) || void 0 === nD ? void 0 : nD.iconShadowRGB) || "black")
- ... (1 more removed lines; see GitHub link above)
+         const dU = null !== HU && void 0 !== HU ? HU : PU(UU, cU, XU);
+         return NU(UU, pU, aU, dU, EU, cU, XU), dU
```

#### 127. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1145-L1146` → after: `L1145-L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1145-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1145-L1146) · [Before (L1145-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1145-L1146)

```diff
-       const WD = null !== vD && void 0 !== vD ? vD : mD.measureText(DD.text).width;
-       return (0, yD.C)(mD, null !== (nD = DD.opacity) && void 0 !== nD ? nD : 1, (() => {
+       const bU = null !== HU && void 0 !== HU ? HU : cU.measureText(UU.text).width;
+       return (0, vU.x)(cU, null !== (sU = UU.opacity) && void 0 !== sU ? sU : 1, (() => {
```

#### 128. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1148-L1154` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1148) · [Before (L1148-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1148-L1154)

```diff
-         ! function(DD, ED, aD, cD, mD, kD) {
-           const TD = FD.TEXT_SHADOW_WIDTH;
-           kD.font = cD, kD.fillStyle = "black";
-           for (const vD of [-1, 1])
-             for (const cD of [-1, 1]) kD.fillText(DD, ED + TD * vD, aD + TD * cD);
-           kD.fillStyle = mD, kD.fillText(DD, ED, aD)
-         }(DD.text, ED, rD(aD, cD), bD, null !== (kD = DD.colour) && void 0 !== kD ? kD : "white", mD)
+         YU(UU.text, pU, zU(aU, EU), KU, null !== (XU = UU.colour) && void 0 !== XU ? XU : "white", cU)
```

#### 129. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1177` → after: `L1171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1171) · [Before (L1177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1177)

```diff
-         of DD) ED.imageSmoothingEnabled = !1, (0, yD.C)(ED, TD, (() => {
+         of UU) pU.imageSmoothingEnabled = !1, (0, vU.x)(pU, dU, (() => {
```

#### 130. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1184` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1203) · [Before (L1184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1184)

```diff
-       (0, yD.C)(TD, kD, (() => {
+       (0, vU.x)(dU, XU, (() => {
```

#### 131. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1201-L1256` → after: `L1220-L1221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1220-L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1220-L1221) · [Before (L1201-L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1201-L1256)

```diff
-       const cD = "object" === typeof DD && null !== DD ? DD : {},
-         mD = function(DD, ED, aD) {
-           if (!Array.isArray(DD) || 0 === DD.length) return [];
-           const cD = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const kD of AD(DD, FD.DEFAULT_FONT_SIZE, aD)) {
-             if ("text" !== kD.kind) {
-               cD[cD.length - 1].items.push({
-                 content: kD,
-                 chars: 1,
-                 size: {
-                   x: 0,
- ... (40 more removed lines; see GitHub link above)
+       const EU = "object" === typeof UU && null !== UU ? UU : {},
+         cU = jU(EU.content, pU, aU);
```

#### 132. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1302` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1326) · [Before (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1302)

```diff
-       const cD = [...Array.isArray(aD) && aD.length > 0 ? aD : LD].sort(((DD, ED) => DD.healthFraction - ED.healthFraction)),
+       const EU = [...Array.isArray(aU) && aU.length > 0 ? aU : eU].sort(((UU, pU) => UU.healthFraction - pU.healthFraction)),
```

#### 133. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1304` → after: `L1328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1328) · [Before (L1304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1304)

```diff
-       return (null !== mD && void 0 !== mD ? mD : cD[cD.length - 1]).colour
+       return (null !== cU && void 0 !== cU ? cU : EU[EU.length - 1]).colour
```

#### 134. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1309` → after: `L1333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1333) · [Before (L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1309)

```diff
-       return aD[0] === aD[1] && /^#[0-9a-f]{6}$/.test(aD[0]) ? parseInt(`${aD[0].slice(1)}ff`, 16) : null
+       return aU[0] === aU[1] && /^#[0-9a-f]{6}$/.test(aU[0]) ? parseInt(`${aU[0].slice(1)}ff`, 16) : null
```

#### 135. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1316-L1318` → after: `L1340-L1356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1340-L1356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1340-L1356) · [Before (L1316-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1316-L1318)

```diff
-     var lD = aD(8619),
-       hD = aD(1574),
-       YD = aD(2961);
+ 
+     function kU(UU) {
+       const pU = UU.lastIndexOf(yU) + yU.length,
+         aU = UU.indexOf(",", pU),
+         EU = UU.slice(pU, aU),
+         cU = "null" === EU ? null : Number(EU);
+       return pU < yU.length || aU < 0 || Number.isNaN(cU) ? {
+         rest: UU,
+         health: JU(JSON.parse(UU).health)
+       } : {
+         rest: UU.slice(0, pU) + UU.slice(aU),
+         health: JU(cU)
+       }
+     }
+     var oU = aU(8705),
+       gU = aU(1641),
+ ... (1 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1324-L1325` → after: `L1362-L1363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1362-L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1362-L1363) · [Before (L1324-L1325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1324-L1325)

```diff
-     var dD = aD(2835),
-       DE = aD(42402);
+     var Ep = aU(2834),
+       cp = aU(42612);
```

#### 137. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1332` → after: `L1370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1370) · [Before (L1332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1332)

```diff
-     const mE = new Set(lD.e);
+     const sp = new Set(oU.c);
```

#### 138. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1344` → after: `L1382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1382) · [Before (L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1344)

```diff
-       const cD = null !== (aD = DD.applyTo) && void 0 !== aD ? aD : "both";
+       const EU = null !== (aU = UU.applyTo) && void 0 !== aU ? aU : "both";
```

#### 139. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1350` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1388) · [Before (L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1350)

```diff
-       return "glow" === DD.style ? ED * OD : Math.ceil(ED / 2) + 1
+       return "glow" === UU.style ? pU * ap : Math.ceil(pU / 2) + 1
```

#### 140. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1355` → after: `L1393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1393) · [Before (L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1355)

```diff
-       const kD = null !== (cD = cE(DD.info)) && void 0 !== cD ? cD : {},
+       const XU = null !== (EU = Hp(UU.info)) && void 0 !== EU ? EU : {},
```

#### 141. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1360` → after: `L1398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1398) · [Before (L1360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1360)

```diff
-         sD = "" === TD || !0 === DD.mesh ? TD : (0, hD.e)(TD, !aD.canSeeRealPlayerNames, nD);
+         DU = "" === dU || !0 === UU.mesh ? dU : (0, gU.b)(dU, !aU.canSeeRealPlayerNames, sU);
```

#### 142. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1363` → after: `L1401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1401) · [Before (L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1363)

```diff
-         SD = Object.hasOwn(ID.u, uD) ? ID.u[uD] : void 0,
+         nU = Object.hasOwn(hU.o, AU) ? hU.o[AU] : void 0,
```

#### 143. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1372` → after: `L1410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1410) · [Before (L1372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1372)

```diff
-         eD = VD ? (0, DE.h)(kD.backgroundColor) : null;
+         CU = bU ? (0, cp.f)(XU.backgroundColor) : null;
```

#### 144. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1388-L1389` → after: `L1426-L1427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1426-L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1426-L1427) · [Before (L1388-L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1388-L1389)

```diff
-         rank: dD.h[bD]
-       }), "number" === typeof DD.Pv && jD.push({
+         rank: Ep.g[rU]
+       }), "number" === typeof UU.bs && VU.push({
```

#### 145. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1391` → after: `L1429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1429) · [Before (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1391)

```diff
-         text: ` ${DD.Pv}m`,
+         text: ` ${UU.bs}m`,
```

#### 146. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1400` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1438) · [Before (L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1400)

```diff
-         tD = KD(null !== WD && void 0 !== WD ? WD : [], ED, aD),
+         PU = IU(null !== fU && void 0 !== fU ? fU : [], pU, aU),
```

#### 147. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1408` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1446) · [Before (L1408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1408)

```diff
-         XD = "never" === (null !== (mD = null === MD || void 0 === MD ? void 0 : MD.display) && void 0 !== mD ? mD : "onDamage") ? 0 : JD + RD,
+         LU = "never" === (null !== (cU = null === qU || void 0 === qU ? void 0 : qU.display) && void 0 !== cU ? cU : "onDamage") ? 0 : YU + NU,
```

#### 148. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1451` → after: `L1489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1489) · [Before (L1451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1451)

```diff
-           if ((0, yD.u)(DD, kD.backgroundColor, cD, UD), HD(jD, (zD - lD) / 2 + FD.HORIZONTAL_PADDING / 2, uE, GD.height, DD, jE, aD), WD) {
+           if ((0, vU.q)(UU, XU.backgroundColor, EU, wU), ZU(VU, (iU - eU) / 2 + MU.HORIZONTAL_PADDING / 2, oU, FU.height, UU, np, aU), fU) {
```

#### 149. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1459` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1497) · [Before (L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1459)

```diff
-             (0, yD.u)(DD, kD.subtitleBackgroundColor, cD, pD), HD(WD, (zD - ZD) / 2 + FD.HORIZONTAL_PADDING / 2, ED, tD.height, DD, jE, aD)
+             (0, vU.q)(UU, XU.subtitleBackgroundColor, EU, OU), ZU(fU, (iU - JU) / 2 + MU.HORIZONTAL_PADDING / 2, pU, PU.height, UU, np, aU)
```

#### 150. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1482-L1515` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1520) · [Before (L1482-L1515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1482-L1515)

```diff
-             }), mD && vE(PD, "healthbar") && ED.push(mD), ED.length > 0 && function(DD, ED, aD) {
-               const cD = TE(ED),
-                 mD = cD / 2,
-                 kD = DD => DD.width > 0 && DD.height > 0,
-                 TD = aD.map((DD => ({
-                   x: DD.x + mD,
-                   y: DD.y + mD,
-                   width: DD.width - cD,
-                   height: DD.height - cD
-                 }))).filter(kD);
-               if (0 === TD.length) return;
-               const vD = ED => {
-                 const aD = ED.filter(kD);
-                 if (0 !== aD.length) {
-                   DD.beginPath();
-                   for (const ED of aD) DD.rect(ED.x, ED.y, ED.width, ED.height);
- ... (18 more removed lines; see GitHub link above)
+             }), cU && vp(lU, "healthbar") && pU.push(cU), pU.length > 0 && Mp(UU, lU, pU)
```

#### 151. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1529` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1534) · [Before (L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1529)

```diff
-           if (VE ??= Math.max(qD(jD, uE, GD.height, ED), qD(null !== WD && void 0 !== WD ? WD : [], uE + GD.height, tD.height, ED)), !(VE <= aD)) return null;
+           if (Kp ??= Math.max(BU(VU, oU, FU.height, pU), BU(null !== fU && void 0 !== fU ? fU : [], oU + FU.height, PU.height, pU)), !(Kp <= aU)) return null;
```

#### 152. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1552` → after: `L1557-L1643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1557-L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1557-L1643) · [Before (L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1552)

```diff
-     var IE = aD(715);
+ 
+     function Mp(UU, pU, aU) {
+       const EU = Dp(pU),
+         cU = EU / 2,
+         XU = UU => UU.width > 0 && UU.height > 0,
+         dU = aU.map((UU => ({
+           x: UU.x + cU,
+           y: UU.y + cU,
+           width: UU.width - EU,
+           height: UU.height - EU
+         }))).filter(XU);
+       if (0 === dU.length) return;
+       const HU = pU => {
+         const aU = pU.filter(XU);
+         if (0 !== aU.length) {
+           UU.beginPath();
+ ... (71 more added lines; see GitHub link above)
```

#### 153. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1563` → after: `L1664-L1678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1664-L1678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1664-L1678) · [Before (L1563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1563)

```diff
-     const CE = {
+ 
+     function Gp(UU, pU, EU) {
+       Lp || (Lp = !0, Promise.resolve().then((() => aU(1718))).then((aU => {
+         let {
+           bC: cU
+         } = aU;
+         cU(new Error("A canvas didn't take canvasTxt's font"), {
+           font: UU,
+           pA: pU,
+           drawnWith: null !== EU && void 0 !== EU ? EU : "the kept font, scaled"
+         })
+       })).catch((() => {})))
+     }
+     const Sp = /^[^\P{Emoji_Presentation}\p{Regional_Indicator}\p{Emoji_Modifier}]+$/u,
+       ip = {
```

#### 154. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1601-L1623` → after: `L1716-L1719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1716-L1719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1716-L1719) · [Before (L1601-L1623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1601-L1623)

```diff
-           } = this, vD = [ED, cD, mD, `${kD}px`, TD].filter(Boolean).join(" "), nD = [
-             [mD, `${kD}px`, yE(TD)].filter(Boolean).join(" "), `${kD}px sans-serif`
-           ], sD = DD.font, ID = function(DD, ED, aD) {
-             for (const cD of ED) {
-               DD.font = cD;
-               const ED = uE(DD.font),
-                 mD = yE(cD);
-               if (null !== ED && Math.abs(ED - aD) <= .5 && DD.font.toLowerCase().includes(mD.toLowerCase())) return cD
-             }
-             return null
-           }(DD, [vD, ...nD], kD);
-           ID !== vD && function(DD, ED, cD) {
-             SE || (SE = !0, Promise.resolve().then((() => aD(1665))).then((aD => {
-               let {
-                 jW: mD
-               } = aD;
- ... (7 more removed lines; see GitHub link above)
+           } = this, dU = [pU, aU, EU, `${cU}px`, XU].filter(Boolean).join(" "), HU = [
+             [EU, `${cU}px`, Np(XU)].filter(Boolean).join(" "), `${cU}px sans-serif`
+           ], sU = UU.font, hU = Yp(UU, [dU, ...HU], cU);
+           hU !== dU && Gp(dU, sU, hU);
```

#### 155. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1645` → after: `L1742-L1814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1742-L1814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1742-L1814) · [Before (L1645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1645)

```diff
-           return 1 === new Set(jD.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * aD / kD(TD), cD / ID(sD.length)))
+           if (1 === new Set(bU.join("").replaceAll("\ufe0f", "")).size) return 1;
+           const CU = Math.max(.4, Math.min(.99 * aU / dU(HU), EU / vU(DU.length)));
+           if (cU && HU.length <= 200)
+             for (let rU = .98; rU >= 1.25 * CU; rU -= .02) {
+               if (vU(this.wrapLines(UU, HU, .99 * aU / XU / rU).rows.length) * rU <= EU) return rU
+             }
+           return CU
+         },
+         evenEmojiRows: function(UU, pU, aU, EU, cU, XU) {
+           const dU = {
+               text: pU,
+               shrink: 1
+             },
+             {
+               fontSize: HU
+             } = this,
+ ... (57 more added lines; see GitHub link above)
```

#### 156. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1657` → after: `L1826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1826) · [Before (L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1657)

```diff
-           "top" === this.vAlign ? ID = cD + TD : "bottom" === this.vAlign ? (ID = nD - SD, FD = nD) : (FD = cD + kD / 2, ID -= CD), uD.forEach((ED => {
+           "top" === this.vAlign ? DU = EU + dU : "bottom" === this.vAlign ? (DU = sU - nU, KU = sU) : (KU = EU + XU / 2, DU -= MU), vU.forEach((pU => {
```

#### 157. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1665-L1666` → after: `L1834-L1835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1834-L1835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1834-L1835) · [Before (L1665-L1666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1665-L1666)

```diff
-           for (const TD of ED) {
-             DD.measureText(TD).width >= aD && (ED = ED.replace(TD, ""))
+           for (const HU of new Set(pU)) {
+             UU.measureText(HU).width >= aU && (pU = pU.replaceAll(HU, ""))
```

#### 158. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1671` → after: `L1840-L1841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1840-L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1840-L1841) · [Before (L1671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1671)

```diff
-             kD = this.justify ? DD.measureText("\u200a").width : 0;
+             XU = this.justify ? UU.measureText("\u200a").width : 0,
+             dU = Pp(pU);
```

#### 159. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1718` → after: `L1890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1890) · [Before (L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1718)

```diff
-             const ED = ID > 0 ? uD + cD : uD;
+             const pU = DU > 0 ? vU + EU : vU;
```

#### 160. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1729` → after: `L1901-L1948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1901-L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1901-L1948) · [Before (L1729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1729)

```diff
-     var eE = aD(8445);
+ 
+     function tp(UU, pU) {
+       var aU;
+       if (!pU.canSeePlayerWrittenText) return null;
+       const {
+         shared: cU,
+         w: XU = 0,
+         h: dU = 0
+       } = UU, HU = !XU;
+       let sU;
+       if (HU) {
+         var hU, DU;
+         sU = null !== (hU = null === cU || void 0 === cU || null === (DU = cU.text) || void 0 === DU ? void 0 : DU.toString()) && void 0 !== hU ? hU : ""
+       } else {
+         if ("string" !== typeof(null === cU || void 0 === cU ? void 0 : cU.text)) return null;
+         sU = cU.text
+ ... (32 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1733-L1734` → after: `L1952-L1976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1952-L1976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1952-L1976) · [Before (L1733-L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1733-L1734)

```diff
-     var WE = aD(42456),
-       wE = aD(42379);
+ 
+     function kp(UU, pU, aU) {
+       var EU;
+       const cU = (0, Jp.l)(UU.opts, yp),
+         XU = (0, Jp.g)(cU, aU),
+         dU = {
+           top: (0, Jp.h)(cU, (0, Jp.m)(UU.top)),
+           around: null !== (EU = UU.around) && void 0 !== EU ? EU : null,
+           showPlayerText: pU.canSeePlayerWrittenText,
+           localPlayerDbId: pU.localPlayerDbId
+         };
+       return {
+         width: XU.pixelWidth,
+         height: XU.pixelHeight,
+         draw: UU => {
+           const {
+ ... (9 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1741` → after: `L1983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R1983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L1983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L1983) · [Before (L1741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1741)

```diff
-     let KE = WE.s,
+     let Ea = op.t,
```

#### 163. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1760` → after: `L2002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2002) · [Before (L1760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1760)

```diff
-         Pv: null,
+         bs: null,
```

#### 164. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1763` → after: `L2005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2005) · [Before (L1763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1763)

```diff
-       XE = [JE(wE.b.Nametag, RE), JE(wE.b.Nametag, {
+       va = [ha(gp.d.Nametag, Da), ha(gp.d.Nametag, {
```

#### 165. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1771` → after: `L2013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2013) · [Before (L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1771)

```diff
-       }), JE(wE.b.MultilineText, {
+       }), ha(gp.d.MultilineText, {
```

#### 166. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1776` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2018) · [Before (L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1776)

```diff
-       }), ...cD.e.map(((DD, ED) => JE(wE.b.Board, {
+       }), ...EU.c.map(((UU, pU) => ha(gp.d.Board, {
```

#### 167. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1788` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2035) · [Before (L1788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1788)

```diff
-         const ED = "undefined" === typeof document ? (0, TD.g)(1, 1, {
+         const pU = "undefined" === typeof document ? (0, dU.f)(1, 1, {
```

#### 168. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1793-L1796` → after: `L2040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2040) · [Before (L1793-L1796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1793-L1796)

```diff
-         ED && function(DD) {
-           const ED = XE.map((ED => UE(ED, DD)));
-           ZE(XE[0], pE())
-         }(ED.canvas)
+         pU && Aa(pU.canvas)
```

#### 169. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1799` → after: `L2043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2043) · [Before (L1799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1799)

```diff
-     let LE = WE.z;
+     let Ma = op.y;
```

#### 170. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1818-L1830` → after: `L2062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2062) · [Before (L1818-L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1818-L1830)

```diff
-       } = function(DD) {
-         const ED = DD.lastIndexOf(fD) + fD.length,
-           aD = DD.indexOf(",", ED),
-           cD = DD.slice(ED, aD),
-           mD = "null" === cD ? null : Number(cD);
-         return ED < fD.length || aD < 0 || Number.isNaN(mD) ? {
-           rest: DD,
-           health: zD(JSON.parse(DD).health)
-         } : {
-           rest: DD.slice(0, ED) + DD.slice(aD),
-           health: zD(mD)
-         }
-       }(DD);
+       } = kU(UU);
```

#### 171. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1839` → after: `L2071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2071) · [Before (L1839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1839)

```diff
-       if (DD === wE.b.Nametag) {
+       if (UU === gp.d.Nametag) {
```

#### 172. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1852` → after: `L2084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2084) · [Before (L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1852)

```diff
-       if (DD === wE.b.MultilineText) {
+       if (UU === gp.d.MultilineText) {
```

#### 173. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1855` → after: `L2087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2087) · [Before (L1855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1855)

```diff
-           cD = JSON.stringify(null !== (mD = DD.box) && void 0 !== mD ? mD : null),
+           cU = JSON.stringify(null !== (EU = UU.box) && void 0 !== EU ? EU : null),
```

#### 174. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1869-L1927` → after: `L2101-L2103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2101-L2103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2101-L2103) · [Before (L1869-L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1869-L1927)

```diff
-       if (DD === wE.b.Board) return function(DD, ED) {
-         var aD;
-         if (!ED.canSeePlayerWrittenText) return null;
-         const {
-           shared: mD,
-           w: kD = 0,
-           h: TD = 0
-         } = DD, vD = !kD;
-         let nD;
-         if (vD) {
-           var sD, ID;
-           nD = null !== (sD = null === mD || void 0 === mD || null === (ID = mD.text) || void 0 === ID ? void 0 : ID.toString()) && void 0 !== sD ? sD : ""
-         } else {
-           if ("string" !== typeof(null === mD || void 0 === mD ? void 0 : mD.text)) return null;
-           nD = mD.text
-         }
- ... (43 more removed lines; see GitHub link above)
+       if (UU === gp.d.Board) return tp(JSON.parse(pU), Ea);
+       if (UU === gp.d.Leaderboard) return kp(JSON.parse(pU), Ea, mp);
+       throw new Error(`unknown text plane kind ${UU}`)
```

#### 175. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1931` → after: `L2107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2107) · [Before (L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1931)

```diff
-       qE < PE && (qE++, console.warn(`[bloxd-wasm-client] ${DD}`, ED))
+       Ha < Op && (Ha++, console.warn(`[bloxd-wasm-client] ${UU}`, pU))
```

#### 176. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1940` → after: `L2129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2129) · [Before (L1940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1940)

```diff
-         const nD = (0, TD.c)(ED);
+         const sU = (0, dU.b)(pU);
```

#### 177. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1945-L1946` → after: `L2134-L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2134-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2134-L2135) · [Before (L1945-L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1945-L1946)

```diff
-         ID !== wE.b.Board && ID !== wE.b.Leaderboard || (KE.boardDrawn(uD, ID === wE.b.Leaderboard), KE.canSeePlayerWrittenText && KE.glyphsShown(uD));
-         const yD = ID === wE.b.Leaderboard && (0, kD.n)("boards") ? performance.now() : null;
+         DU !== gp.d.Board && DU !== gp.d.Leaderboard || (Ea.boardDrawn(vU, DU === gp.d.Leaderboard), Ea.canSeePlayerWrittenText && Ea.glyphsShown(vU));
+         const AU = DU === gp.d.Leaderboard && (0, XU.m)("boards") ? performance.now() : null;
```

#### 178. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1956-L1959` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2145) · [Before (L1956-L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1956-L1959)

```diff
-           FD = DD => cD ? function(DD) {
-             const ED = 2 ** Math.ceil(Math.log2(DD));
-             return Math.min(YE, ED - DD > DD - ED / 2 ? ED / 2 : ED)
-           }(DD) : Math.min(ME, Math.ceil(DD * CD)),
+           KU = UU => EU ? Wa(UU) : Math.min(mp, Math.ceil(UU * MU)),
```

#### 179. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1961-L1967` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2147) · [Before (L1961-L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1961-L1967)

```diff
-         ! function(DD, ED, aD, cD, mD) {
-           const kD = Math.max(DD.width, aD),
-             TD = Math.max(DD.height, cD),
-             vD = mD || kD * TD > Math.max(NE * aD * cD, GE),
-             [nD, sD] = vD ? [aD, cD] : [kD, TD];
-           nD === DD.width && sD === DD.height ? ED.clearRect(0, 0, nD, sD) : (DD.width = nD, DD.height = sD)
-         }(ED, nD, jD, VD, aD), nD.save();
+         qa(pU, sU, VU, bU, aU), sU.save();
```

#### 180. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1975` → after: `L2155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2155) · [Before (L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1975)

```diff
-           (0, mD.p)(uD, jD, VD, performance.now() - yD)
+           (0, cU.n)(vU, VU, bU, performance.now() - AU)
```

#### 181. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1997` → after: `L2177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2177) · [Before (L1997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L1997)

```diff
-         if (gE ??= (0, TD.g)(1, 1), !gE) return null;
+         if (Fa ??= (0, dU.f)(1, 1), !Fa) return null;
```

#### 182. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2011` → after: `L2191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2191) · [Before (L2011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L2011)

```diff
-   10494: (DD, ED, aD) => {
+   10594: (UU, pU, aU) => {
```

#### 183. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2023-L2024` → after: `L2203-L2204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2203-L2204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2203-L2204) · [Before (L2023-L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L2023-L2024)

```diff
-       d: () => kD,
-       f: () => cD
+       b: () => XU,
+       c: () => EU
```

#### 184. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2052` → after: `L2232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2232) · [Before (L2052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L2052)

```diff
-   42448: (DD, ED, aD) => {
+   42664: (UU, pU, aU) => {
```

#### 185. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2055` → after: `L2235-L2236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2235-L2236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2235-L2236) · [Before (L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L2055)

```diff
-       E: () => uD,
+       C: () => VU,
+       G: () => lU,
```

#### 186. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2057-L2060` → after: `L2238-L2240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2238-L2240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2238-L2240) · [Before (L2057-L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L2057-L2060)

```diff
-       I: () => VD,
-       M: () => eD,
-       N: () => wD,
-       e: () => mD,
+       J: () => qU,
+       L: () => FU,
+       c: () => cU,
```

#### 187. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2065` → after: `L2244-L2245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2244-L2245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/114.js#L2244-L2245) · [Before (L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/114.js#L2065)

```diff
-       r: () => yD,
+       p: () => RU,
+       t: () => bU,
```
