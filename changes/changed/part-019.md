# Changed — Bundle Modifications Report (Part 019 / 091)

- **Updated at**: `2026-12-23T01:02 JST`
- **Part**: `19 / 91` (**313** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 31. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L830-L831` → after: `L513-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L513-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L513-L516) · [Before (L830-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L830-L831)

```diff
-     function Pm(EE, mE, XE, uE, OE) {
-       return Math.min(EE + Math.min(mE / XE, uE) * OE, 2)
+     function Xk(kk) {
+       var mk;
+       const Gk = null === (mk = kk.winningGroup) || void 0 === mk ? void 0 : mk.rows;
+       return kk.groups.every((kk => 1 === kk.rows.length)) && 1 === (null === Gk || void 0 === Gk ? void 0 : Gk.length) && !0 !== Gk[0].left ? Gk[0] : void 0
```

#### 32. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L834-L847` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L520-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L520-L521) · [Before (L834-L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L834-L847)

```diff
-     function om(EE, mE) {
-       let XE;
-       const OE = new Am(EE, new vE(EE, mE));
-       return {
-         onCreate(EE) {
-           XE = EE, (0, uE.b)() && OE.drawNoParticles()
-         },
-         onAfterRender(EE) {
-           OE.onAfterRender(XE, EE)
-         },
-         onClose() {
-           OE.dispose(XE)
-         }
-       }
+     function gk(kk) {
+       return "coop" !== kk.outcome
```

#### 33. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L850` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L524) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L850)

```diff
-   64394: (EE, mE, XE) => {
+   10156: (kk, mk, Gk) => {
```

#### 34. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L852-L854` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L526) · [Before (L852-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L852-L854)

```diff
-       d: () => uE,
-       e: () => UE,
-       f: () => OE
+       c: () => xk
```

#### 35. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L856` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L528-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L528-L530) · [Before (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L856)

```diff
-     const uE = 1 / .6;
+     var Qk = Gk(7822);
+     const hk = 3,
+       ck = Jk((0, Qk.d)("#35436e"));
```

#### 36. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L858-L862` → after: `L532-L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L532-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L532-L537) · [Before (L858-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L858-L862)

```diff
-     function OE(EE, mE, XE) {
-       return {
-         at: EE,
-         colours: [mE, XE],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+     function xk(kk) {
+       const mk = (0, Qk.d)(kk);
+       if (Hk(mk)) return kk;
+       for (let Gk = 5; Gk < 100; Gk += 5) {
+         const kk = (0, Qk.d)((0, Qk.h)(mk.map((kk => kk + (255 - kk) * Gk / 100))));
+         if (Hk(kk)) return (0, Qk.h)(kk)
```

#### 37. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L870-L949` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L543-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L543-L544) · [Before (L870-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L870-L949)

```diff
-       const [
-         [mE, XE, uE],
-         [OE, pE, lE]
-       ] = EE.colours, [UE, DE] = "number" === typeof EE.alpha ? [EE.alpha, EE.alpha] : EE.alpha, qE = {
-         minColor: [mE, XE, uE, UE],
-         maxColor: [OE, pE, lE, DE]
-       }, CE = [{
-         timeFraction: 0,
-         ...qE
-       }];
-       return EE.hold && CE.push({
-         timeFraction: EE.hold,
-         ...qE
-       }), CE.push({
-         timeFraction: 1,
-         minColor: [mE, XE, uE, 0],
- ... (64 more removed lines; see GitHub link above)
+       return mk = Jk(kk), Gk = ck, (Math.max(mk, Gk) + .05) / (Math.min(mk, Gk) + .05) >= hk;
+       var mk, Gk
```

#### 38. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L960-L962` → after: `L547-L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L547-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L547-L552) · [Before (L960-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L960-L962)

```diff
-     function lE() {
-       return "undefined" !== typeof window && (EE = (0, OE.isMobile)(), mE = (0, uE.b)(), EE && null !== mE && pE.has(mE));
-       var EE, mE
+     function Jk(kk) {
+       const [mk, Gk, Qk] = kk.map((kk => {
+         const mk = kk / 255;
+         return mk <= .03928 ? mk / 12.92 : ((mk + .055) / 1.055) ** 2.4
+       }));
+       return .2126 * mk + .7152 * Gk + .0722 * Qk
```

#### 39. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L965` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L555) · [Before (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L965)

```diff
-   64408: (EE, mE, XE) => {
+   10185: (kk, mk, Gk) => {
```

#### 40. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L967-L968` → after: `L557-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L557-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L557-L558) · [Before (L967-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L967-L968)

```diff
-       c: () => DE,
-       e: () => UE
+       e: () => xk,
+       i: () => ck
```

#### 41. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L970-L979` → after: `L560-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L560-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L560-L569) · [Before (L970-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L970-L979)

```diff
-     var uE = XE(9704),
-       OE = XE(9750),
-       pE = XE(9759);
-     const lE = OE.p.map((EE => {
-       let {
-         dx: mE,
-         dz: XE
-       } = EE;
-       return [mE, 0, XE]
-     }));
+     var Qk = Gk(10170);
+     let hk = {
+       open: async () => {
+         throw new Error(Qk.c.viewerLoadFailed.text)
+       },
+       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
+       encode: async () => null,
+       fileHandle: () => null,
+       markSaved: () => {}
+     };
```

#### 42. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L982-L983` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L572) · [Before (L982-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L982-L983)

```diff
-       const mE = uE.f[EE];
-       return !!mE && EE !== uE.c && !mE.model && !mE.Oc && !1 !== mE.solid && !mE.RY
+       hk = kk
```

#### 43. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L985-L1009` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L574-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L574-L576) · [Before (L985-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L985-L1009)

```diff
-     class DE {
-       constructor(EE) {
-         this.model = EE, this.reshapeOffsets = [...lE, [0, -1, 0]]
-       }
-       handles(EE) {
-         const mE = uE.f[EE];
-         return (null === mE || void 0 === mE ? void 0 : mE.model) === this.model && void 0 !== mE.attachedTop
-       }
-       affects(EE) {
-         return this.handles(EE) || UE(EE) || (0, pE.k)(uE.f[EE])
-       }
-       shape(EE, mE, XE, lE, DE) {
-         let qE = this.handles(EE(mE, XE + 1, lE)) ? OE.k : 0;
-         return OE.p.forEach(((DE, CE) => {
-           let {
-             dx: IE,
- ... (9 more removed lines; see GitHub link above)
+ 
+     function xk() {
+       return hk
```

#### 44. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1012` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L579) · [Before (L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1012)

```diff
-   7912: (EE, mE, XE) => {
+   10170: (kk, mk, Gk) => {
```

#### 45. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1018` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L584) · [Before (L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1018)

```diff
-       o: () => lE
+       n: () => Jk
```

#### 46. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1020-L1021` → after: `L586-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L586-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L586-L588) · [Before (L1020-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1020-L1021)

```diff
-     const uE = ["sine", "triangle", "square", "sawtooth"],
-       OE = 55,
+     var Qk = Gk(27);
+     const hk = 1500,
+       ck = 1e3,
```

#### 47. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1023-L1038` → after: `L590-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L590-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L590-L592) · [Before (L1023-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1023-L1038)

```diff
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
-             exclaimLiftSemitones: 1.5
-           },
-           syllableMs: 60
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
```

#### 48. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1040-L1055` → after: `L594-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L594-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L594-L596) · [Before (L1040-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1040-L1055)

```diff
-         regular: {
-           waveform: "triangle",
-           pitchHz: 195,
-           glideSemitones: -.6,
-           durationMs: 70,
-           attackMs: 2,
-           releaseMs: 12,
-           lowpassHz: null,
-           volume: 1,
-           intonation: {
-             variationSemitones: 1.5,
-             declineSemitones: 2,
-             questionRiseSemitones: 4,
-             exclaimLiftSemitones: 2
-           },
-           syllableMs: 52
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
```

#### 49. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1057-L1072` → after: `L598-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L598-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L598-L600) · [Before (L1057-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1057-L1072)

```diff
-         dark: {
-           waveform: "sawtooth",
-           pitchHz: 80,
-           glideSemitones: -.6,
-           durationMs: 85,
-           attackMs: 6,
-           releaseMs: 16,
-           lowpassHz: 420,
-           volume: 1.05,
-           intonation: {
-             variationSemitones: 1,
-             declineSemitones: 3.5,
-             questionRiseSemitones: 2.5,
-             exclaimLiftSemitones: 1
-           },
-           syllableMs: 64
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
```

#### 50. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1074-L1089` → after: `L602-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L602-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L602-L604) · [Before (L1074-L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1074-L1089)

```diff
-         "high-pitched": {
-           waveform: "triangle",
-           pitchHz: 300,
-           glideSemitones: -.8,
-           durationMs: 55,
-           attackMs: 2,
-           releaseMs: 10,
-           lowpassHz: null,
-           volume: .8,
-           intonation: {
-             variationSemitones: 2.2,
-             declineSemitones: 2,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 3
-           },
-           syllableMs: 44
+         clipSaved: {
+           text: "Clip saved",
+           type: "Success"
```

#### 51. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1091-L1106` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L606-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L606-L608) · [Before (L1091-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1091-L1106)

```diff
-         gruff: {
-           waveform: "sawtooth",
-           pitchHz: 105,
-           glideSemitones: -.8,
-           durationMs: 75,
-           attackMs: 4,
-           releaseMs: 14,
-           lowpassHz: 900,
-           volume: .85,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 3,
-             questionRiseSemitones: 3,
-             exclaimLiftSemitones: 2
-           },
-           syllableMs: 58
+         limitReached: {
+           text: "Your recording reached its size limit, so it was saved.",
+           type: "Warning"
```

#### 52. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1108-L1123` → after: `L610-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L610-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L610-L612) · [Before (L1108-L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1108-L1123)

```diff
-         lively: {
-           waveform: "square",
-           pitchHz: 230,
-           glideSemitones: .6,
-           durationMs: 55,
-           attackMs: 2,
-           releaseMs: 10,
-           lowpassHz: 2400,
-           volume: .5,
-           intonation: {
-             variationSemitones: 2.6,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 3.5
-           },
-           syllableMs: 44
+         recordingDiscarded: {
+           text: "Your recording stopped and couldn't be saved.",
+           type: "Error"
```

#### 53. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1125-L1140` → after: `L614-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L614-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L614-L617) · [Before (L1125-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1125-L1140)

```diff
-         posh: {
-           waveform: "triangle",
-           pitchHz: 175,
-           glideSemitones: 1.2,
-           durationMs: 90,
-           attackMs: 6,
-           releaseMs: 20,
-           lowpassHz: 2e3,
-           volume: 1,
-           intonation: {
-             variationSemitones: 2,
-             declineSemitones: 4,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 2.5
-           },
-           syllableMs: 60
+         recordingTurnedOff: {
+           text: "This game turned off recording, so your recording was discarded",
+           type: "Error",
+           timeoutMs: 3e3
```

#### 54. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1142-L1157` → after: `L619-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L619-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L619-L695) · [Before (L1142-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1142-L1157)

```diff
-         mechanical: {
-           waveform: "square",
-           pitchHz: 140,
-           glideSemitones: 0,
-           durationMs: 60,
-           attackMs: 0,
-           releaseMs: 4,
-           lowpassHz: 1400,
-           volume: .55,
-           intonation: {
-             variationSemitones: 0,
-             declineSemitones: 0,
-             questionRiseSemitones: 0,
-             exclaimLiftSemitones: 0
-           },
-           syllableMs: 62
+         recordingFailed: {
+           text: "Your recording couldn't be saved, so try again.",
+           type: "Error"
+         },
+         clipFailed: {
+           text: "Your clip couldn't be saved, so try again.",
+           type: "Error"
+         },
+         clipEmpty: {
+           text: "Clip buffer is empty",
+           type: "Error"
+         },
+         clippingNotOn: {
+           text: "Clipping is not enabled",
+           type: "Error"
+         },
+ ... (61 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1159` → after: `L697-L698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L697-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L697-L698) · [Before (L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1159)

```diff
-       };
+       },
+       Hk = new Set(Object.values(xk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));
```

#### 56. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1162` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L701) · [Before (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1162)

```diff
-       return "string" !== typeof EE ? EE : Object.hasOwn(pE, EE) ? pE[EE] : null
+       return kk instanceof Error && Hk.has(kk.message) ? kk.message : void 0
```

#### 57. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1165-L1166` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L704-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L704-L705) · [Before (L1165-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1165-L1166)

```diff
-     function UE(EE, mE, XE) {
-       return Math.min(XE, Math.max(mE, EE))
+     function dk(kk) {
+       Qk.l.Ij("hideBottomMessage", kk.text)
```

#### 58. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1170-L1191` → after: `L709-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L709-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/125.js#L709-L715) · [Before (L1170-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/125.js#L1170-L1191)

```diff
-       const mE = UE(EE.durationMs, 10, 500),
-         XE = UE(EE.attackMs, 0, mE),
-         {
-           intonation: OE
-         } = EE;
-       return {
-         waveform: uE.includes(EE.waveform) ? EE.waveform : "sine",
-         pitchHz: UE(EE.pitchHz, 20, 4e3),
-         glideSemitones: UE(EE.glideSemitones, -24, 24),
-         durationMs: mE,
-         attackMs: XE,
-         releaseMs: UE(EE.releaseMs, 0, mE - XE),
-         lowpassHz: null === EE.lowpassHz ? null : UE(EE.lowpassHz, 20, 2e4),
-         volume: UE(EE.volume, 0, 2),
-         intonation: {
-           variationSemitones: UE(OE.variationSemitones, 0, 6),
- ... (6 more removed lines; see GitHub link above)
+       var mk;
+       const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
+       Qk.l.Ij("showBottomMessage", {
+         message: kk.text,
+         timeoutLength: Gk,
+         type: kk.type
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/126.js#L4-L372) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/126.js#L4)

```diff
-   7917: (EE, mE, XE) => {
+   10139: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       A: () => xk,
+       e: () => jk,
+       i: () => Uk,
+       k: () => Mk,
+       n: () => Hk,
+       p: () => dk,
+       q: () => Zk,
+       t: () => nk,
+       u: () => gk,
+       w: () => Xk
+     });
+     var Qk = Gk(450),
+       hk = Gk(7179);
+     const ck = 4;
+ ... (353 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L6-L13` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/126.js#L374) · [Before (L6-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/126.js#L6-L13)

```diff
-       Howl: () => OE.Howl,
-       Howler: () => OE.Howler,
-       howlerOutput: () => DE,
-       howlerResumed: () => HE,
-       musicOutput: () => TE,
-       readyAudioContext: () => jE,
-       resumeHowler: () => bE,
-       whenAudioOutput: () => AE
+       default: () => Ck
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L15-L164` → after: `L376-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L376-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/126.js#L376-L394) · [Before (L15-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/126.js#L15-L164)

```diff
-     var uE, OE = XE(7919),
-       pE = XE(1190),
-       lE = XE(7228);
-     const UE = OE.Howler,
-       DE = UE;
- 
-     function qE() {
-       var EE, mE;
-       if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
-       const XE = navigator.audioSession;
-       let uE;
-       "auto" === (null === XE || void 0 === XE ? void 0 : XE.type) && (XE.type = "ambient");
-       try {
-         uE = new AudioContext({
-           sampleRate: 44100
-         })
- ... (134 more removed lines; see GitHub link above)
+     Gk(10118);
+     var Qk = Gk(68),
+       hk = Gk(1991),
+       ck = Gk(10216),
+       xk = Gk(2579),
+       Hk = Gk(1298),
+       Jk = Gk(1424),
+       dk = Gk(1807),
+       Zk = Gk(1922),
+       jk = Gk(1976),
+       Mk = Gk(1913),
+       nk = Gk(1355),
+       ek = Gk(4941),
+       Xk = Gk(10241),
+       Uk = Gk(7555),
+       gk = Gk(10247),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L168-L170` → after: `L398-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L398-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/126.js#L398-L501) · [Before (L168-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/126.js#L168-L170)

```diff
-       UE.state = "running";
-       for (const mE of UE._howls) mE._emit("resume");
-       null === (EE = UE._autoSuspend) || void 0 === EE || EE.call(UE)
+       const {
+         t: mk
+       } = (0, Jk.F)(), Gk = (0, jk.useNavigatePreserveSearch)(), Ck = (0, hk.n)(), {
+         urlId: Rk = ""
+       } = (0, hk.v)(), {
+         userContext: Pk,
+         isUserContextUpdating: Lk
+       } = (0, nk.b)(), [ik, Ik] = (0, Qk.useState)({
+         status: "loading"
+       }), [Tk, vk] = (0, Qk.useState)(0), Sk = (0, ck.l)().version, uk = (0, Qk.useRef)(null);
+       (0, Qk.useEffect)((() => {
+         xk.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), Hk.f.close({
+           gameState: "landingPage"
+         })
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L175-L179` → after: `L688-L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L688-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/126.js#L688-L739) · [Before (L175-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/126.js#L175-L179)

```diff
-       (UE.volume(), UE.ctx && UE.autoUnlock) && (null === (EE = UE._unlockAudio) || void 0 === EE || EE.call(UE))
-     }
-     JE && (UE._autoSuspend = () => oE > 0 ? OE.Howler : JE()), Promise.all([XE.e(249), XE.e(248)]).then((() => XE(13247))).catch((EE => {
-       console.error("Button click sound failed to load", EE)
-     }))
+       const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
+       Qk.l.Ij("showBottomMessage", {
+         message: kk.text,
+         timeoutLength: Gk,
+         type: kk.type
+       })
+     }
+   },
+   7822: (kk, mk, Gk) => {
+     function Qk(kk) {
+       return `#${[0,1,2].map((mk=>Math.round(Math.min(255,Math.max(0,kk[mk]))).toString(16).padStart(2,"0"))).join("")}`
+     }
+ 
+     function hk(kk) {
+       return [parseInt(kk.slice(1, 3), 16), parseInt(kk.slice(3, 5), 16), parseInt(kk.slice(5, 7), 16)]
+     }
+ ... (36 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L2)

```diff
- export const ids = [126, 127, 248];
+ export const ids = [127];
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L4-L7) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L4-L13)

```diff
-   7917: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       Howl: () => OE.Howl,
-       Howler: () => OE.Howler,
-       howlerOutput: () => DE,
-       howlerResumed: () => HE,
-       musicOutput: () => TE,
-       readyAudioContext: () => jE,
-       resumeHowler: () => bE,
-       whenAudioOutput: () => AE
+   7837: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => wk,
+       c: () => ak
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L9-L28) · [Before (L15-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L15-L19)

```diff
-     var uE, OE = XE(7919),
-       pE = XE(1190),
-       lE = XE(7228);
-     const UE = OE.Howler,
-       DE = UE;
+     var Qk = Gk(7842),
+       hk = Gk(439);
+     const ck = 120,
+       xk = 260,
+       Hk = 1.15,
+       Jk = 1.2,
+       dk = 2,
+       Zk = 1.08,
+       jk = .8,
+       Mk = .95,
+       nk = 8,
+       ek = "[\"')\\]\u300d\u300f\uff09]*",
+       Xk = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${ek}$`),
+       Uk = new RegExp(`[?\uff1f]${ek}$`),
+       gk = new RegExp(`[!\uff01]${ek}$`),
+       lk = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L21-L29` → after: `L30-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L30-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L30-L207) · [Before (L21-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L21-L29)

```diff
-     function qE() {
-       var EE, mE;
-       if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
-       const XE = navigator.audioSession;
-       let uE;
-       "auto" === (null === XE || void 0 === XE ? void 0 : XE.type) && (XE.type = "ambient");
-       try {
-         uE = new AudioContext({
-           sampleRate: 44100
+     function Pk(kk) {
+       let mk = 2166136261;
+       for (let Gk = 0; Gk < kk.length; Gk++) mk ^= kk.charCodeAt(Gk), mk = Math.imul(mk, 16777619);
+       return (mk >>> 0) / 4294967295 * 2 - 1
+     }
+ 
+     function Lk(kk) {
+       var mk;
+       if (qk.test(kk)) return 1;
+       const Gk = kk.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         Qk = Gk.replace(/[^0-9]/g, "");
+       if (Qk.length > 0 && !/\p{L}/u.test(Gk)) return Math.min(Qk.length, 4);
+       const hk = null !== (mk = Gk.match(Rk)) && void 0 !== mk ? mk : [];
+       if (0 === hk.length) {
+         var ck, xk;
+         const kk = null !== (ck = null === (xk = Gk.match(/\p{L}/gu)) || void 0 === xk ? void 0 : xk.length) && void 0 !== ck ? ck : 0;
+ ... (162 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L31-L32` → after: `L209-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L209-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L209-L246) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L31-L32)

```diff
-       } catch {
-         return
+       })),
+       Jk = new Map;
+     for (const qm of Hk) Jk.set(qm.sourceId, Object.freeze({
+       kind: qm,
+       state: "source",
+       distance: 0
+     })), Jk.set(qm.fallingId, Object.freeze({
+       kind: qm,
+       state: "falling",
+       distance: 0
+     })), qm.flowingIds.forEach(((kk, mk) => {
+       Jk.set(kk, Object.freeze({
+         kind: qm,
+         state: "flowing",
+         distance: mk + 1
+       }))
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L34-L35` → after: `L248-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L248-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L248-L334) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L34-L35)

```diff
-       const OE = uE.createGain();
-       OE.gain.setValueAtTime(UE._muted ? 0 : null !== (EE = UE._volume) && void 0 !== EE ? EE : 1, uE.currentTime), OE.connect(uE.destination), UE.ctx = uE, UE.masterGain = OE, null === (mE = UE._setup) || void 0 === mE || mE.call(UE)
+       var hk;
+       return Qk
+     }
+ 
+     function nk() {
+       let kk = 0;
+       for (const mk of Hk) kk = Math.max(kk, mk.stillId, mk.sourceId, mk.fallingId, ...mk.flowingIds);
+       return kk
+     }
+     var ek = Gk(65289),
+       Xk = Gk(45244);
+     class Uk {
+       constructor() {
+         this.bounds = new Int32Array(6 * Xk.j), this.next = new Float64Array(4 * Xk.j), this.sent = new Float64Array(4 * Xk.j), this.VY = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       Vj(kk, mk, Gk, Qk, hk) {
+ ... (71 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L53` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L338-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L338-L339) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L53)

```diff
-       UE.ctx && UE.masterGain ? EE() : ME.push(EE)
+       const mk = xk.g[kk];
+       return 0 !== kk && !mk.model && !mk.CM && !mk.transTex
```

#### 8. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L57-L66` → after: `L355-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L355-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L355-L372) · [Before (L57-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L57-L66)

```diff
-       for (; UE._html5AudioPool.length < UE.html5PoolSize;) {
-         const EE = new Audio;
-         EE._unlocked = !0, UE._releaseHtml5Audio(EE)
-       }
-       for (const mE of UE._howls)
-         if (!mE._webAudio)
-           for (const XE of mE._getSoundIds()) {
-             var EE;
-             const uE = null === (EE = mE._soundById(XE)) || void 0 === EE ? void 0 : EE._node;
-             uE && !uE._unlocked && (uE._unlocked = !0, uE.load())
+       return {
+         xs: new Int32Array(lk),
+         ys: new Int32Array(lk),
+         zs: new Int32Array(lk),
+         ceilings: new Uint16Array(lk)
+       }
+     }
+     class ak {
+       constructor(kk, mk) {
+         this.lava = kk, this.fluidColumn = mk, this.hang = new ek.h(Pk, 4, Sk), this.land = new ek.h(vk, 4, Sk), this.falls = Array.from({
+           length: 33
+         }, ((kk, mk) => new ek.h(function(kk) {
+           if (0 === kk) return Lk;
+           const mk = ik(kk) + .05;
+           return {
+             ...Lk,
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L69-L76` → after: `L462-L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L462-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L462-L474) · [Before (L69-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L69-L76)

```diff
-     UE._setup = function() {
-       if (null === eE || void 0 === eE || eE.call(this), UE.ctx && UE.masterGain && ME.length > 0) {
-         const mE = ME;
-         ME = [];
-         for (const XE of mE) try {
-           XE()
-         } catch (EE) {
-           console.error("Audio output waiter failed", EE)
+     class wk {
+       constructor() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.marginMs = kk, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
+       }
+       get isIn() {
+         return this.in
+       }
+       update(kk, mk, Gk) {
+         if (kk === this.in) return !1;
+         if (this.in = kk, kk) {
+           const kk = Gk - this.outSinceMs;
+           return this.fresh = Number.isNaN(kk) || kk >= 1e3 - this.marginMs, this.inSinceMs = Gk, !1
```

#### 10. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L79-L87` → after: `L579-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L579-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L579-L788) · [Before (L79-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L79-L87)

```diff
-     }, (0, lE.h)() && (UE._unlockAudio = () => {
-       const EE = UE.ctx;
-       if (UE._audioUnlocked || !EE) return;
-       UE.autoUnlock = !1;
-       const mE = EE.createBuffer(1, 1, 22050);
-       UE._scratchBuffer = mE;
-       const XE = new AbortController;
-       let uE = "afterPaint";
-       const OE = () => {
+       loopAt(kk) {
+         return this.loops[kk] ? this.placed[kk] : null
+       }
+       stop() {
+         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (bk.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (bk.l.unsubscribe(this.adWatch), this.adWatch = null)
+       }
+       pickSecond(kk, mk, Gk) {
+         let {
+           xs: Qk,
+           ys: hk,
+           zs: ck,
+           blockIds: xk
+         } = mk, Hk = -1, Jk = 81;
+         for (let Xk = 0; Xk < Gk; Xk++) {
+           const kk = Qk[Xk] + .5,
+             mk = hk[Xk] + 1,
+ ... (194 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L89-L94` → after: `L790-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L790-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L790-L807) · [Before (L89-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L89-L94)

```diff
-           if (UE._audioUnlocked) return;
-           null === (uE = UE._autoResume) || void 0 === uE || uE.call(UE);
-           const OE = EE.createBufferSource();
-           OE.buffer = mE, OE.connect(EE.destination), OE.start(0), EE.resume().catch((() => {})), OE.onended = () => {
-             OE.disconnect(0), UE._audioUnlocked = !0, XE.abort();
-             for (const EE of UE._howls) EE._emit("unlock")
+           const dk = mk[Uk];
+           if (0 === dk) continue;
+           this.lavaSeen = !0;
+           const Zk = xk + Uk % rk,
+             nk = Gk[Uk],
+             ek = Jk + Math.floor(Uk / rk);
+           if (this.lights.add(Zk, Hk, nk, ek), this.dripping && this.drips.consider(kk, Zk, nk, ek), !kk.isBlockInLoadedChunk(Zk, nk + 1, ek) || 0 !== kk.getBlockId(Zk, nk + 1, ek)) continue;
+           null === (Mk = this.sounds) || void 0 === Mk || Mk.offer(Zk, nk, ek, dk), this.seen++;
+           const Xk = this.seen <= km ? this.seen - 1 : Math.floor(Math.random() * this.seen),
+             gk = nk + 1 - (jk ? (15 & this.fluidColumn[dk]) / 16 : 0);
+           Xk < km && Xm(Qk, Xk, Zk, nk, ek, dk, gk);
+           const lk = Zk + .5 - ck[0],
+             pk = ek + .5 - ck[2],
+             qk = Math.max(Math.abs(gk - ck[1]), Math.abs(gk - this.feetY));
+           if (lk * lk + qk * qk + pk * pk <= mm * mm) {
+             this.nearSeen++;
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L97-L98` → after: `L841-L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L841-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L841-L842) · [Before (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L97-L98)

```diff
-         DE = () => {
-           PE(), OE()
+         onAfterRender(kk) {
+           hk.onAfterRender(Gk, kk)
```

#### 13. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L100-L115` → after: `L844-L854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L844-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L844-L854) · [Before (L100-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L100-L115)

```diff
-         qE = mE => {
-           if (PE(), "inTap" === uE) {
-             if ("running" === EE.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), OE()
-           } else "afterPaint" === uE && (uE = "queued", (0, pE.b)(mE.timeStamp, (() => {
-             uE = "inTap", OE()
-           })))
-         };
-       for (const pE of ["touchstart", "touchend"]) document.addEventListener(pE, DE, {
-         capture: !0,
-         signal: XE.signal
-       });
-       for (const pE of lE.c) document.addEventListener(pE, qE, {
-         capture: !0,
-         signal: XE.signal
-       })
+         onClose() {
+           hk.dispose(Gk)
+         }
+       }
+     }
+   },
+   65289: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Qk,
+       h: () => Hk,
+       j: () => hk
```

#### 14. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L117-L118` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L856) · [Before (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L117-L118)

```diff
-     let oE = 0;
-     const JE = null === (uE = UE._autoSuspend) || void 0 === uE ? void 0 : uE.bind(OE.Howler);
+     const Qk = 1 / .6;
```

#### 15. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L120-L129` → after: `L858-L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L858-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L858-L904) · [Before (L120-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L120-L129)

```diff
-     function TE() {
-       jE();
-       const {
-         ctx: EE,
-         masterGain: mE
-       } = UE;
-       return EE && mE ? {
-         ctx: EE,
-         destination: mE,
-         holdAwake: EE => {
+     function hk(kk, mk, Gk) {
+       return {
+         at: kk,
+         colours: [mk, Gk],
+         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       }
+     }
+     const ck = {
+       kind: "smokePuff"
+     };
+ 
+     function xk(kk) {
+       const [
+         [mk, Gk, Qk],
+         [hk, ck, xk]
+       ] = kk.colours, [Hk, Jk] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, dk = {
+ ... (31 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L131-L147` → after: `L906-L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L906-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L906-L949) · [Before (L131-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L131-L147)

```diff
-           (oE += EE ? 1 : -1, EE) ? null === (mE = UE._autoResume) || void 0 === mE || mE.call(UE): null === (XE = UE._autoSuspend) || void 0 === XE || XE.call(UE)
-         },
-         sleep: () => {
-           var mE;
-           if (oE > 0 || "suspending" === UE.state || "running" !== EE.state) return;
-           yE(), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE);
-           const XE = UE._suspendTimer;
-           if (null === XE || void 0 === XE) return;
-           clearTimeout(XE), UE._suspendTimer = null, UE.state = "suspending";
-           const uE = () => {
-             var EE, mE;
-             (UE.state = "suspended", UE._resumeAfterSuspend) && (delete UE._resumeAfterSuspend, null === (EE = UE._autoResume) || void 0 === EE || EE.call(UE), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE))
-           };
-           EE.suspend().then(uE, uE)
-         },
-         wake: bE
- ... (1 more removed lines; see GitHub link above)
+           return {
+             texture: null !== (Gk = kk.texture) && void 0 !== Gk ? Gk : kk.soft ? ck : "square_particle",
+             capacity: mk,
+             minLifeTime: kk.life[0] / Qk,
+             maxLifeTime: kk.life[1] / Qk,
+             minEmitPower: kk.power[0] * Qk,
+             maxEmitPower: kk.power[1] * Qk,
+             minSize: kk.size[0],
+             maxSize: kk.size[1],
+             emitRate: 0,
+             gravity: [0, kk.lift * Qk * Qk, 0],
+             dir1: [-kk.spread, 1, -kk.spread],
+             dir2: [kk.spread, 1, kk.spread],
+             colorGradients: kk.ramp ? (hk = kk.ramp, hk.map((kk => {
+               let {
+                 at: mk,
+ ... (28 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L151` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L961-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L961-L962) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L151)

```diff
-       UE._suspendTimer && (clearTimeout(UE._suspendTimer), UE._suspendTimer = null)
+       return "undefined" !== typeof window && (kk = (0, hk.isMobile)(), mk = (0, Qk.c)(), kk && null !== mk && ck.has(mk));
+       var kk, mk
```

#### 18. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L154-L158` → after: `L981-L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L981-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L981-L1008) · [Before (L154-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L154-L158)

```diff
-     function bE() {
-       const EE = UE.ctx;
-       if (EE && "running" !== EE.state) {
-         if ("suspending" === UE.state) return UE._resumeAfterSuspend = !0, void EE.resume().catch((() => {}));
-         yE(), EE.resume().then(hE, (() => {}))
+     function Hk(kk) {
+       const mk = Qk.g[kk];
+       return !!mk && kk !== Qk.e && !mk.model && !mk.CM && !1 !== mk.solid && !mk.kN
+     }
+     class Jk {
+       constructor(kk) {
+         this.model = kk, this.reshapeOffsets = [...xk, [0, -1, 0]]
+       }
+       handles(kk) {
+         const mk = Qk.g[kk];
+         return (null === mk || void 0 === mk ? void 0 : mk.model) === this.model && void 0 !== mk.attachedTop
+       }
+       affects(kk) {
+         return this.handles(kk) || Hk(kk) || (0, ck.n)(Qk.g[kk])
+       }
+       shape(kk, mk, Gk, xk, Jk) {
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L162-L163` → after: `L1161-L1162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1161-L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L1161-L1162) · [Before (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L162-L163)

```diff
-     function HE() {
-       "suspending" !== UE.state ? hE() : UE._resumeAfterSuspend = !0
+     function xk(kk) {
+       return "string" !== typeof kk ? kk : Object.hasOwn(ck, kk) ? ck[kk] : null
```

#### 20. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L166-L170` → after: `L1165-L1166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1165-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L1165-L1166) · [Before (L166-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L166-L170)

```diff
-     function hE() {
-       var EE;
-       UE.state = "running";
-       for (const mE of UE._howls) mE._emit("resume");
-       null === (EE = UE._autoSuspend) || void 0 === EE || EE.call(UE)
+     function Hk(kk, mk, Gk) {
+       return Math.min(Gk, Math.max(mk, kk))
```

#### 21. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L173-L175` → after: `L1169-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1169-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/127.js#L1169-L1191) · [Before (L173-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/127.js#L173-L175)

```diff
-     function jE() {
-       var EE;
-       (UE.volume(), UE.ctx && UE.autoUnlock) && (null === (EE = UE._unlockAudio) || void 0 === EE || EE.call(UE))
+     function Jk(kk) {
+       const mk = Hk(kk.durationMs, 10, 500),
+         Gk = Hk(kk.attackMs, 0, mk),
+         {
+           intonation: hk
+         } = kk;
+       return {
+         waveform: Qk.includes(kk.waveform) ? kk.waveform : "sine",
+         pitchHz: Hk(kk.pitchHz, 20, 4e3),
+         glideSemitones: Hk(kk.glideSemitones, -24, 24),
+         durationMs: mk,
+         attackMs: Gk,
+         releaseMs: Hk(kk.releaseMs, 0, mk - Gk),
+         lowpassHz: null === kk.lowpassHz ? null : Hk(kk.lowpassHz, 20, 2e4),
+         volume: Hk(kk.volume, 0, 2),
+         intonation: {
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [126, 128];
+ export const ids = [128];
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L77` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/128.js#L4-L77)

```diff
-   38398: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       countDecodesAs: () => IE,
-       decodedAudio: () => cE
-     });
-     var uE = XE(6021),
-       OE = XE(7917);
-     const pE = OE.Howler,
-       lE = new Map;
-     let UE = 0;
-     const DE = {
-         song: 0,
-         sound: 0
-       },
-       qE = new WeakMap,
-       CE = new WeakSet;
- ... (58 more removed lines; see GitHub link above)
+   7847: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L88-L90` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/128.js#L15-L17) · [Before (L88-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/128.js#L88-L90)

```diff
-     var uE, OE = XE(7919),
-       pE = XE(1190),
-       lE = XE(7228);
+     var Qk, hk = Gk(7852),
+       ck = Gk(1114),
+       xk = Gk(7197);
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L96` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/128.js#L23) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/128.js#L96)

```diff
-       if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
+       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L108` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/128.js#L35) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/128.js#L108)

```diff
-       OE.gain.setValueAtTime(UE._muted ? 0 : null !== (EE = UE._volume) && void 0 !== EE ? EE : 1, uE.currentTime), OE.connect(uE.destination), UE.ctx = uE, UE.masterGain = OE, null === (mE = UE._setup) || void 0 === mE || mE.call(UE)
+       hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L152` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/128.js#L79) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/128.js#L152)

```diff
-     }, (0, lE.h)() && (UE._unlockAudio = () => {
+     }, (0, xk.i)() && (Hk._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L177` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/128.js#L104) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/128.js#L177)

```diff
-           } else "afterPaint" === uE && (uE = "queued", (0, pE.b)(mE.timeStamp, (() => {
+           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L185` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/128.js#L112) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/128.js#L185)

```diff
-       for (const pE of lE.c) document.addEventListener(pE, qE, {
+       for (const ck of xk.b) document.addEventListener(ck, dk, {
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L250` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/128.js#L177) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/128.js#L250)

```diff
-     JE && (UE._autoSuspend = () => oE > 0 ? OE.Howler : JE()), Promise.all([XE.e(249), XE.e(248)]).then((() => XE(13247))).catch((EE => {
+     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [126, 128, 129];
+ export const ids = [128, 129, 258];
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/129.js#L4) · [Before (L4-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/129.js#L4-L90)

```diff
-   38398: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       countDecodesAs: () => IE,
-       decodedAudio: () => cE
-     });
-     var uE = XE(6021),
-       OE = XE(7917);
-     const pE = OE.Howler,
-       lE = new Map;
-     let UE = 0;
-     const DE = {
-         song: 0,
-         sound: 0
-       },
-       qE = new WeakMap,
-       CE = new WeakSet;
- ... (71 more removed lines; see GitHub link above)
+   7847: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L101-L103` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/129.js#L15-L17) · [Before (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/129.js#L101-L103)

```diff
-     var uE, OE = XE(7919),
-       pE = XE(1190),
-       lE = XE(7228);
+     var Qk, hk = Gk(7852),
+       ck = Gk(1114),
+       xk = Gk(7197);
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L109` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/129.js#L23) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/129.js#L109)

```diff
-       if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
+       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L121` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/129.js#L35) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/129.js#L121)

```diff
-       OE.gain.setValueAtTime(UE._muted ? 0 : null !== (EE = UE._volume) && void 0 !== EE ? EE : 1, uE.currentTime), OE.connect(uE.destination), UE.ctx = uE, UE.masterGain = OE, null === (mE = UE._setup) || void 0 === mE || mE.call(UE)
+       hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L165` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/129.js#L79) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/129.js#L165)

```diff
-     }, (0, lE.h)() && (UE._unlockAudio = () => {
+     }, (0, xk.i)() && (Hk._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L190` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/129.js#L104) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/129.js#L190)

```diff
-           } else "afterPaint" === uE && (uE = "queued", (0, pE.b)(mE.timeStamp, (() => {
+           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L198` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/129.js#L112) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/129.js#L198)

```diff
-       for (const pE of lE.c) document.addEventListener(pE, qE, {
+       for (const ck of xk.b) document.addEventListener(ck, dk, {
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L263` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/129.js#L177) · [Before (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/129.js#L263)

```diff
-     JE && (UE._autoSuspend = () => oE > 0 ? OE.Howler : JE()), Promise.all([XE.e(249), XE.e(248)]).then((() => XE(13247))).catch((EE => {
+     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
```

#### 10. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L267-L357` → after: `L181-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L181-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/129.js#L181-L186) · [Before (L267-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/129.js#L267-L357)

```diff
-   38414: (EE, mE, XE) => {
-     function uE(EE, mE) {
-       let {
-         afterJoin: XE,
-         joining: uE,
-         idle: OE,
-         fetchFile: pE,
-         zu: lE = () => !1
-       } = mE;
-       const UE = mE => {
-         mE >= EE.length || lE() || XE((() => {
-           OE((() => {
-             lE() || (uE() ? UE(mE) : pE(EE[mE]).catch((() => {})).finally((() => {
-               UE(mE + 1)
-             })))
-           }))
- ... (75 more removed lines; see GitHub link above)
+   13467: (kk, mk, Gk) => {
+     Gk.r(mk);
+     var Qk = Gk(7847),
+       hk = Gk(13473),
+       ck = Gk(13480),
+       xk = Gk(2211);
```

#### 11. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L359-L645` → after: `L188-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L188-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/129.js#L188-L193) · [Before (L359-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/129.js#L359-L645)

```diff
- 
-     function pE(EE) {
-       return OE = EE, () => {
-         OE === EE && (OE = null)
-       }
-     }
- 
-     function lE() {
-       return null !== OE
-     }
- 
-     function UE(EE, mE, XE, pE) {
-       const lE = function(EE, mE) {
-         return "randomCannon" === EE || "randomFirecracker" === EE ? "explosion" : EE.startsWith("gun") ? /_shot_|^headshot/.test(mE) ? "combat" : null : EE.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(mE) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
-       }(EE, mE);
-       if (null === lE || !OE) return;
- ... (271 more removed lines; see GitHub link above)
+     (0, xk.b)((kk => {
+       Hk ??= new Qk.Howl({
+         src: [...(0, ck.q)("uiClick").src]
+       });
+       const mk = Hk.play(hk.c);
+       (0, hk.e)(Hk, .5 * kk, mk)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [126, 130];
+ export const ids = [128, 130];
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/130.js#L4)

```diff
-   41663: (EE, mE, XE) => {
+   38839: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/130.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/130.js#L6)

```diff
-       recoverAudio: () => UE
+       countDecodesAs: () => jk,
+       decodedAudio: () => Mk
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8-L11` → after: `L9-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L9-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/130.js#L9-L31) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/130.js#L8-L11)

```diff
-     var uE = XE(1190),
-       OE = XE(7917),
-       pE = XE(7228);
-     let lE = null;
+     var Qk = Gk(6009),
+       hk = Gk(7847);
+     const ck = hk.Howler,
+       xk = new Map;
+     let Hk = 0;
+     const Jk = {
+         song: 0,
+         sound: 0
+       },
+       dk = new WeakMap,
+       Zk = new WeakSet;
+ 
+     function jk(kk, mk) {
+       return dk.set(kk, mk), kk
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L14-L31` → after: `L34-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L34-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/130.js#L34-L74) · [Before (L14-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/130.js#L14-L31)

```diff
-       var mE;
-       const XE = OE.howlerOutput.ctx;
-       if (!XE) return;
-       if (null === (mE = lE) || void 0 === mE || mE.abort(), lE = null, "hidden" !== document.visibilityState && ("running" === XE.state ? (0, OE.howlerResumed)() : (0, OE.resumeHowler)(), EE()), "running" === XE.state) return;
-       const UE = new AbortController;
-       lE = UE;
-       const DE = EE => {
-         "running" !== XE.state ? (0, uE.b)(EE.timeStamp, OE.resumeHowler) : UE.abort()
-       };
-       for (const uE of pE.d) document.addEventListener(uE, DE, {
-         capture: !0,
-         signal: UE.signal
-       });
-       XE.addEventListener("statechange", (() => {
-         "running" === XE.state && UE.abort()
-       }), {
- ... (2 more removed lines; see GitHub link above)
+       if (Zk.has(kk)) return;
+       Zk.add(kk);
+       const mk = 1 === kk.decodeAudioData.length,
+         Gk = kk.decodeAudioData.bind(kk);
+       kk.decodeAudioData = (kk, Qk, hk) => {
+         const Zk = kk => {
+           const mk = ck._howls.filter((kk => "loaded" !== kk._state));
+           try {
+             null === Qk || void 0 === Qk || Qk(kk)
+           } finally {
+             const Gk = mk.find((kk => "loaded" === kk._state));
+             void 0 !== Gk && "string" === typeof Gk._src && function(kk, mk, Gk) {
+               var Qk;
+               Hk += Gk - (null !== (Qk = xk.get(mk)) && void 0 !== Qk ? Qk : 0), xk.set(mk, Gk);
+               const hk = dk.get(kk);
+               void 0 !== hk && Jk[hk]++
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L34` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/130.js#L77) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/130.js#L34)

```diff
-   7917: (EE, mE, XE) => {
+   7847: (kk, mk, Gk) => {
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L45-L47` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L88-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/130.js#L88-L90) · [Before (L45-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/130.js#L45-L47)

```diff
-     var uE, OE = XE(7919),
-       pE = XE(1190),
-       lE = XE(7228);
+     var Qk, hk = Gk(7852),
+       ck = Gk(1114),
+       xk = Gk(7197);
```

#### 8. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L53` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/130.js#L96) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/130.js#L53)

```diff
-       if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
+       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
```

#### 9. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L65` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/130.js#L108) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/130.js#L65)

```diff
-       OE.gain.setValueAtTime(UE._muted ? 0 : null !== (EE = UE._volume) && void 0 !== EE ? EE : 1, uE.currentTime), OE.connect(uE.destination), UE.ctx = uE, UE.masterGain = OE, null === (mE = UE._setup) || void 0 === mE || mE.call(UE)
+       hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
```

#### 10. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L109` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/130.js#L152) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/130.js#L109)

```diff
-     }, (0, lE.h)() && (UE._unlockAudio = () => {
+     }, (0, xk.i)() && (Hk._unlockAudio = () => {
```

#### 11. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L134` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/130.js#L177) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/130.js#L134)

```diff
-           } else "afterPaint" === uE && (uE = "queued", (0, pE.b)(mE.timeStamp, (() => {
+           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
```

#### 12. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L142` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/130.js#L185) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/130.js#L142)

```diff
-       for (const pE of lE.c) document.addEventListener(pE, qE, {
+       for (const ck of xk.b) document.addEventListener(ck, dk, {
```

#### 13. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L207` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/130.js#L250) · [Before (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/130.js#L207)

```diff
-     JE && (UE._autoSuspend = () => oE > 0 ? OE.Howler : JE()), Promise.all([XE.e(249), XE.e(248)]).then((() => XE(13247))).catch((EE => {
+     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L3)

```diff
- export const ids = [131];
+ export const ids = [128, 130, 131];
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L5-L68` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L4-L40) · [Before (L5-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L5-L68)

```diff
-   7919: (EE, mE, XE) => {
-     var uE;
-     ! function() {
-       var OE = function() {
-         this.init()
-       };
-       OE.prototype = {
-         init: function() {
-           var EE = this || pE;
-           return EE._counter = 1e3, EE._html5AudioPool = [], EE.html5PoolSize = 10, EE._codecs = {}, EE._howls = [], EE._muted = !1, EE._volume = 1, EE._canPlayEvent = "canplaythrough", EE._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, E … [truncated]
-         },
-         volume: function(EE) {
-           var mE = this || pE;
-           if (EE = parseFloat(EE), mE.ctx || LE(), "undefined" !== typeof EE && EE >= 0 && EE <= 1) {
-             if (mE._volume = EE, mE._muted) return mE;
-             mE.usingWebAudio && mE.masterGain.gain.setValueAtTime(EE, pE.ctx.currentTime);
- ... (48 more removed lines; see GitHub link above)
+   38839: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       countDecodesAs: () => jk,
+       decodedAudio: () => Mk
+     });
+     var Qk = Gk(6009),
+       hk = Gk(7847);
+     const ck = hk.Howler,
+       xk = new Map;
+     let Hk = 0;
+     const Jk = {
+         song: 0,
+         sound: 0
+       },
+       dk = new WeakMap,
+       Zk = new WeakSet;
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L70-L342` → after: `L42-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L42-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L42-L50) · [Before (L70-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L70-L342)

```diff
-             mE = "undefined" !== typeof Audio ? new Audio : null
-           } catch (CE) {
-             return EE
-           }
-           if (!mE || "function" !== typeof mE.canPlayType) return EE;
-           var XE = mE.canPlayType("audio/mpeg;").replace(/^no$/, ""),
-             uE = EE._navigator ? EE._navigator.userAgent : "",
-             OE = uE.match(/OPR\/([0-6].)/g),
-             lE = OE && parseInt(OE[0].split("/")[1], 10) < 33,
-             UE = -1 !== uE.indexOf("Safari") && -1 === uE.indexOf("Chrome"),
-             DE = uE.match(/Version\/(.*?) /),
-             qE = UE && DE && parseInt(DE[1], 10) < 15;
-           return EE._codecs = {
-             mp3: !(lE || !XE && !mE.canPlayType("audio/mp3;").replace(/^no$/, "")),
-             mpeg: !!XE,
-             opus: !!mE.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
- ... (257 more removed lines; see GitHub link above)
+             null === Qk || void 0 === Qk || Qk(kk)
+           } finally {
+             const Gk = mk.find((kk => "loaded" === kk._state));
+             void 0 !== Gk && "string" === typeof Gk._src && function(kk, mk, Gk) {
+               var Qk;
+               Hk += Gk - (null !== (Qk = xk.get(mk)) && void 0 !== Qk ? Qk : 0), xk.set(mk, Gk);
+               const hk = dk.get(kk);
+               void 0 !== hk && Jk[hk]++
+             }(Gk, Gk._src, kk.length * kk.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L345-L617` → after: `L53-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L53-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L53-L152) · [Before (L345-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L345-L617)

```diff
-         },
-         mute: function(EE, mE) {
-           var XE = this;
-           if ("loaded" !== XE._state || XE._playLock) return XE._queue.push({
-             event: "mute",
-             action: function() {
-               XE.mute(EE, mE)
-             }
-           }), XE;
-           if ("undefined" === typeof mE) {
-             if ("boolean" !== typeof EE) return XE._muted;
-             XE._muted = EE
-           }
-           for (var uE = XE._getSoundIds(mE), OE = 0; OE < uE.length; OE++) {
-             var lE = XE._soundById(uE[OE]);
-             lE && (lE._muted = EE, lE._interval && XE._stopFade(lE._id), XE._webAudio && lE._node ? lE._node.gain.setValueAtTime(EE ? 0 : lE._volume, pE.ctx.currentTime) : lE._node && (lE._node.muted = !!pE._muted || EE), XE._emit("mute", lE._id))
- ... (257 more removed lines; see GitHub link above)
+         };
+         if (!mk) return Gk(kk, Zk, hk);
+         const jk = Gk(kk).then(Zk);
+         return jk.catch((kk => {
+           null === hk || void 0 === hk || hk(kk)
+         })), jk
+       }
+     }(0, Qk.g)(Mk);
+     const ek = hk.Howl.prototype,
+       Xk = ek.init;
+     ek.init = function(kk) {
+       return hk.Howler.volume(), ck.ctx && nk(ck.ctx), Xk.call(this, kk)
+     };
+     const Uk = ek.unload;
+     ek.unload = function() {
+       const kk = this._src,
+ ... (84 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L619-L632` → after: `L154-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L154-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L154-L162) · [Before (L619-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L619-L632)

```diff
-           return [EE]
-         },
-         _refreshBuffer: function(EE) {
-           return EE._node.bufferSource = pE.ctx.createBufferSource(), EE._node.bufferSource.buffer = DE[this._src], EE._panner ? EE._node.bufferSource.connect(EE._panner) : EE._node.bufferSource.connect(EE._node), EE._node.bufferSource.loop = EE._loop, EE._loop && (EE._node.buffe … [truncated]
-         },
-         _cleanBuffer: function(EE) {
-           var mE = pE._navigator && pE._navigator.vendor.indexOf("Apple") >= 0;
-           if (pE._scratchBuffer && EE.bufferSource && (EE.bufferSource.onended = null, EE.bufferSource.disconnect(0), mE)) try {
-             EE.bufferSource.buffer = pE._scratchBuffer
-           } catch (XE) {}
-           return EE.bufferSource = null, this
-         },
-         _clearSound: function(EE) {
-           /MSIE |Trident\//.test(pE._navigator && pE._navigator.userAgent) || (EE.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
+     }
+     Hk._setup = function() {
+       if (null === Xk || void 0 === Xk || Xk.call(this), Hk.ctx && Hk.masterGain && ek.length > 0) {
+         const mk = ek;
+         ek = [];
+         for (const Gk of mk) try {
+           Gk()
+         } catch (kk) {
+           console.error("Audio output waiter failed", kk)
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L634-L695` → after: `L164-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L164-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L164-L180) · [Before (L634-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L634-L695)

```diff
-       };
-       var UE = function(EE) {
-         this._parent = EE, this.init()
-       };
-       UE.prototype = {
-         init: function() {
-           var EE = this,
-             mE = EE._parent;
-           return EE._muted = mE._muted, EE._loop = mE._loop, EE._volume = mE._volume, EE._rate = mE._rate, EE._seek = 0, EE.fI = !0, EE._ended = !0, EE._sprite = "__default", EE._id = ++pE._counter, mE._sounds.push(EE), EE.create(), EE
-         },
-         create: function() {
-           var EE = this,
-             mE = EE._parent,
-             XE = pE._muted || EE._muted || EE._parent._muted ? 0 : EE._volume;
-           return mE._webAudio ? (EE._node = "undefined" === typeof pE.ctx.createGain ? pE.ctx.createGainNode() : pE.ctx.createGain(), EE._node.gain.setValueAtTime(XE, pE.ctx.currentTime), EE._node.paused = !0, EE._node.connect(pE.masterGain)) : pE.noAudio || (EE._node = pE._obtai … [truncated]
-         },
- ... (46 more removed lines; see GitHub link above)
+       }
+     }, (0, xk.i)() && (Hk._unlockAudio = () => {
+       const kk = Hk.ctx;
+       if (Hk._audioUnlocked || !kk) return;
+       Hk.autoUnlock = !1;
+       const mk = kk.createBuffer(1, 1, 22050);
+       Hk._scratchBuffer = mk;
+       const Gk = new AbortController;
+       let Qk = "afterPaint";
+       const hk = () => {
+           var Qk;
+           if (Hk._audioUnlocked) return;
+           null === (Qk = Hk._autoResume) || void 0 === Qk || Qk.call(Hk);
+           const hk = kk.createBufferSource();
+           hk.buffer = mk, hk.connect(kk.destination), hk.start(0), kk.resume().catch((() => {})), hk.onended = () => {
+             hk.disconnect(0), Hk._audioUnlocked = !0, Gk.abort();
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L698-L705` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L183-L184) · [Before (L698-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L698-L705)

```diff
-         IE = function(EE, mE) {
-           var XE = function() {
-               mE._emit("loaderror", null, "Decoding audio data failed.")
-             },
-             uE = function(EE) {
-               EE && mE._sounds.length > 0 ? (DE[mE._src] = EE, cE(mE, EE)) : XE()
-             };
-           "undefined" !== typeof Promise && 1 === pE.ctx.decodeAudioData.length ? pE.ctx.decodeAudioData(EE).then(uE).catch(XE) : pE.ctx.decodeAudioData(EE, uE, XE)
+         Jk = () => {
+           gk(), hk()
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L707-L728` → after: `L186-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L186-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L186-L192) · [Before (L707-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L707-L728)

```diff
-         cE = function(EE, mE) {
-           mE && !EE._duration && (EE._duration = mE.duration), 0 === Object.keys(EE._sprite).length && (EE._sprite = {
-             __default: [0, 1e3 * EE._duration]
-           }), "loaded" !== EE._state && (EE._state = "loaded", EE._emit("load"), EE._loadQueue())
-         },
-         LE = function() {
-           if (pE.usingWebAudio) {
-             try {
-               "undefined" !== typeof AudioContext ? pE.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? pE.ctx = new webkitAudioContext : pE.usingWebAudio = !1
-             } catch (OE) {
-               pE.usingWebAudio = !1
-             }
-             pE.ctx || (pE.usingWebAudio = !1);
-             var EE = /iP(hone|od|ad)/.test(pE._navigator && pE._navigator.platform),
-               mE = pE._navigator && pE._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
-               XE = mE ? parseInt(mE[1], 10) : null;
- ... (6 more removed lines; see GitHub link above)
+         dk = mk => {
+           if (gk(), "inTap" === Qk) {
+             if ("running" === kk.state) return;
+             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), hk()
+           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
+             Qk = "inTap", hk()
+           })))
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L730-L737` → after: `L194-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L194-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L194-L252) · [Before (L730-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L730-L737)

```diff
-       void 0 === (uE = function() {
-         return {
-           Howler: pE,
-           Howl: lE
-         }
-       }.apply(mE, [])) || (EE.exports = uE), mE.Howler = pE, mE.Howl = lE, "undefined" !== typeof XE.g ? (XE.g.HowlerGlobal = OE, XE.g.Howler = pE, XE.g.Howl = lE, XE.g.Sound = UE) : "undefined" !== typeof window && (window.HowlerGlobal = OE, window.Howler = pE, window.Howl = lE, … [truncated]
-     }(),
-     function() {
+       for (const ck of ["touchstart", "touchend"]) document.addEventListener(ck, Jk, {
+         capture: !0,
+         signal: Gk.signal
+       });
+       for (const ck of xk.b) document.addEventListener(ck, dk, {
+         capture: !0,
+         signal: Gk.signal
+       })
+     });
+     let lk = 0;
+     const pk = null === (Qk = Hk._autoSuspend) || void 0 === Qk ? void 0 : Qk.bind(hk.Howler);
+ 
+     function qk() {
+       ik();
+       const {
+         ctx: kk,
+ ... (43 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L739-L776` → after: `L254-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L254-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L254-L333) · [Before (L739-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L739-L776)

```diff
-       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(EE) {
-         var mE = this;
-         if (!mE.ctx || !mE.ctx.listener) return mE;
-         for (var XE = mE._howls.length - 1; XE >= 0; XE--) mE._howls[XE].stereo(EE);
-         return mE
-       }, HowlerGlobal.prototype.pos = function(EE, mE, XE) {
-         var uE = this;
-         return uE.ctx && uE.ctx.listener ? (mE = "number" !== typeof mE ? uE._pos[1] : mE, XE = "number" !== typeof XE ? uE._pos[2] : XE, "number" !== typeof EE ? uE._pos : (uE._pos = [EE, mE, XE], "undefined" !== typeof uE.ctx.listener.positionX ? (uE.ctx.listener.positionX.setT … [truncated]
-       }, HowlerGlobal.prototype.orientation = function(EE, mE, XE, uE, OE, pE) {
-         var lE = this;
-         if (!lE.ctx || !lE.ctx.listener) return lE;
-         var UE = lE._orientation;
-         return mE = "number" !== typeof mE ? UE[1] : mE, XE = "number" !== typeof XE ? UE[2] : XE, uE = "number" !== typeof uE ? UE[3] : uE, OE = "number" !== typeof OE ? UE[4] : OE, pE = "number" !== typeof pE ? UE[5] : pE, "number" !== typeof EE ? UE : (lE._orientation = [EE, m … [truncated]
-       }, Howl.prototype.init = (EE = Howl.prototype.init, function(mE) {
-         var XE = this;
-         return XE._orientation = mE.orientation || [1, 0, 0], XE._stereo = mE.stereo || null, XE._pos = mE.pos || null, XE._pannerAttr = {
- ... (22 more removed lines; see GitHub link above)
+       Hk.state = "running";
+       for (const mk of Hk._howls) mk._emit("resume");
+       null === (kk = Hk._autoSuspend) || void 0 === kk || kk.call(Hk)
+     }
+ 
+     function ik() {
+       var kk;
+       (Hk.volume(), Hk.ctx && Hk.autoUnlock) && (null === (kk = Hk._unlockAudio) || void 0 === kk || kk.call(Hk))
+     }
+     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
+       console.error("Button click sound failed to load", kk)
+     }))
+   },
+   38843: (kk, mk, Gk) => {
+     function Qk(kk, mk) {
+       let {
+ ... (64 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L784-L788` → after: `L336-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L336-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L336-L394) · [Before (L784-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L784-L788)

```diff
-         for (var pE = uE._getSoundIds(XE), lE = 0; lE < pE.length; lE++) {
-           var UE = uE._soundById(pE[lE]);
-           if (UE) {
-             if ("number" !== typeof EE) return UE._stereo;
-             UE._stereo = EE, UE._pos = [EE, 0, 0], UE._node && (UE._pannerAttr.panningModel = "equalpower", UE._panner && UE._panner.pan || mE(UE, OE), "spatial" === OE ? "undefined" !== typeof UE._panner.positionX ? (UE._panner.positionX.setValueAtTime(EE, Howler.ctx.currentTime … [truncated]
+       }
+     }
+     const hk = new Qk(8e3),
+       ck = new Qk(6e4);
+ 
+     function xk() {
+       hk.chunkArrived(), ck.chunkArrived()
+     }
+ 
+     function Hk() {
+       hk.worldReset(), ck.worldReset()
+     }
+   },
+   38841: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Qk
+ ... (43 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L791-L803` → after: `L400-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L400-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L400-L440) · [Before (L791-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L791-L803)

```diff
-         return uE
-       }, Howl.prototype.pos = function(EE, XE, uE, OE) {
-         var pE = this;
-         if (!pE._webAudio) return pE;
-         if ("loaded" !== pE._state) return pE._queue.push({
-           event: "pos",
-           action: function() {
-             pE.pos(EE, XE, uE, OE)
-           }
-         }), pE;
-         if (XE = "number" !== typeof XE ? 0 : XE, uE = "number" !== typeof uE ? -.5 : uE, "undefined" === typeof OE) {
-           if ("number" !== typeof EE) return pE._pos;
-           pE._pos = [EE, XE, uE]
+       }
+     }
+     const dk = () => Qk.b.get("gameState"),
+       Zk = Jk(ck.h, dk, Hk.h),
+       jk = Jk(ck.k, dk, Hk.h),
+       Mk = Zk.wait,
+       nk = jk.wait,
+       ek = jk.settledIdle
+   },
+   38858: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Hk
+     });
+     var Qk = Gk(13480),
+       hk = Gk(38866),
+       ck = Gk(7847),
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L805-L810` → after: `L442-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L442-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L442-L465) · [Before (L805-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L805-L810)

```diff
-         for (var lE = pE._getSoundIds(OE), UE = 0; UE < lE.length; UE++) {
-           var DE = pE._soundById(lE[UE]);
-           if (DE) {
-             if ("number" !== typeof EE) return DE._pos;
-             DE._pos = [EE, XE, uE], DE._node && (DE._panner && !DE._panner.pan || mE(DE, "spatial"), "undefined" !== typeof DE._panner.positionX ? (DE._panner.positionX.setValueAtTime(EE, Howler.ctx.currentTime), DE._panner.positionY.setValueAtTime(XE, Howler.ctx.currentTime), DE … [truncated]
-           }
+         dk.length > 0 && (0, xk.d)(dk, kk)
+       }
+     }({
+       ...Gk(38849).b,
+       fetchFile: hk.e,
+       canPlay: kk => !!ck.Howler.codecs(kk)
+     })
+   },
+   38871: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => pk,
+       h: () => gk,
+       l: () => Uk
+     });
+     var Qk = Gk(1612),
+       hk = Gk(7847);
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L813-L832` → after: `L558-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L558-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L558-L570) · [Before (L813-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L813-L832)

```diff
-       }, Howl.prototype.orientation = function(EE, XE, uE, OE) {
-         var pE = this;
-         if (!pE._webAudio) return pE;
-         if ("loaded" !== pE._state) return pE._queue.push({
-           event: "orientation",
-           action: function() {
-             pE.orientation(EE, XE, uE, OE)
-           }
-         }), pE;
-         if (XE = "number" !== typeof XE ? pE._orientation[1] : XE, uE = "number" !== typeof uE ? pE._orientation[2] : uE, "undefined" === typeof OE) {
-           if ("number" !== typeof EE) return pE._orientation;
-           pE._orientation = [EE, XE, uE]
-         }
-         for (var lE = pE._getSoundIds(OE), UE = 0; UE < lE.length; UE++) {
-           var DE = pE._soundById(lE[UE]);
-           if (DE) {
- ... (4 more removed lines; see GitHub link above)
+       }
+     }
+     class hk {
+       constructor() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         this.booleans = {}, this._onUpdate = void 0, this._onUpdate = kk
+       }
+       setBooleanType(kk, mk) {
+         const Gk = this._getTotalBooleanVal();
+         this.booleans[kk] = !!mk;
+         const Qk = this.getTotalBooleanVal();
+         var hk;
+         Qk !== Gk && (null === (hk = this._onUpdate) || void 0 === hk || hk.call(this, Qk, this.booleans));
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L893` → after: `L573-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L573-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/131.js#L573-L607) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/131.js#L893)

```diff
-     }()
+       removeBoolean(kk) {
+         const mk = this._getTotalBooleanVal();
+         delete this.booleans[kk];
+         const Gk = this._getTotalBooleanVal();
+         var Qk;
+         null !== Gk && Gk !== mk && (null === (Qk = this._onUpdate) || void 0 === Qk || Qk.call(this, Gk, this.booleans));
+         return null !== Gk && void 0 !== Gk && Gk
+       }
+       getBooleanType(kk) {
+         return this.booleans[kk]
+       }
+       getTotalBooleanVal() {
+         throw new Error("This is an abstract class, use BooleanAndCombinator")
+       }
+       forceUpdate() {
+         var kk;
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [132];
+ export const ids = [128, 132];
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L4-L12) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L4)

```diff
-   54084: EE => {
+   42053: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       recoverAudio: () => Hk
+     });
+     var Qk = Gk(1114),
+       hk = Gk(7847),
+       ck = Gk(7197);
+     let xk = null;
+ 
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L6-L7` → after: `L14-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L14-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L14-L31) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L6-L7)

```diff
-       var mE = new Error("Cannot find module '" + EE + "'");
-       throw mE.code = "MODULE_NOT_FOUND", mE
+       var mk;
+       const Gk = hk.howlerOutput.ctx;
+       if (!Gk) return;
+       if (null === (mk = xk) || void 0 === mk || mk.abort(), xk = null, "hidden" !== document.visibilityState && ("running" === Gk.state ? (0, hk.howlerResumed)() : (0, hk.resumeHowler)(), kk()), "running" === Gk.state) return;
+       const Hk = new AbortController;
+       xk = Hk;
+       const Jk = kk => {
+         "running" !== Gk.state ? (0, Qk.c)(kk.timeStamp, hk.resumeHowler) : Hk.abort()
+       };
+       for (const Qk of ck.f) document.addEventListener(Qk, Jk, {
+         capture: !0,
+         signal: Hk.signal
+       });
+       Gk.addEventListener("statechange", (() => {
+         "running" === Gk.state && Hk.abort()
+       }), {
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L22-L24` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L34-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L34-L43) · [Before (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L22-L24)

```diff
-   54054: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => uE
+   7847: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       Howl: () => hk.Howl,
+       Howler: () => hk.Howler,
+       howlerOutput: () => Jk,
+       howlerResumed: () => Pk,
+       musicOutput: () => qk,
+       readyAudioContext: () => ik,
+       resumeHowler: () => Rk,
+       whenAudioOutput: () => Uk
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L26-L4439` → after: `L45-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L45-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L45-L62) · [Before (L26-L4439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L26-L4439)

```diff
-     const uE = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- ... (4398 more removed lines; see GitHub link above)
+     var Qk, hk = Gk(7852),
+       ck = Gk(1114),
+       xk = Gk(7197);
+     const Hk = hk.Howler,
+       Jk = Hk;
+ 
+     function dk() {
+       var kk, mk;
+       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
+       const Gk = navigator.audioSession;
+       let Qk;
+       "auto" === (null === Gk || void 0 === Gk ? void 0 : Gk.type) && (Gk.type = "ambient");
+       try {
+         Qk = new AudioContext({
+           sampleRate: 44100
+         })
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4442-L4454` → after: `L67-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L67-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L67-L80) · [Before (L4442-L4454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L4442-L4454)

```diff
-     XE.d(mE, {
-       A: () => CE,
-       D: () => IE,
-       c: () => DE,
-       e: () => qE,
-       i: () => UE,
-       l: () => uE,
-       p: () => OE,
-       s: () => pE,
-       w: () => lE
-     });
-     const OE = uE("\\w$."),
-       pE = uE("\\w.,");
+     Hk._mobileUnloaded = !0;
+     const Zk = Hk.volume.bind(hk.Howler);
+     Hk.volume = function() {
+       return dk(), Zk(...arguments)
+     };
+     const jk = Hk.mute.bind(hk.Howler);
+     Hk.mute = kk => (dk(), jk(kk));
+     const Mk = hk.Howl.prototype,
+       nk = Mk.init;
+     Mk.init = function(kk) {
+       return dk(), nk.call(this, kk)
+     };
+     let ek = [];
+     const Xk = Hk._setup;
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4457` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L83) · [Before (L4457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L4457)

```diff
-       return mE => DE(mE, EE)
+       Hk.ctx && Hk.masterGain ? kk() : ek.push(kk)
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4460-L4461` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L86-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L86-L97) · [Before (L4460-L4461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L4460-L4461)

```diff
-     function UE(EE) {
-       return mE => !EE.test(mE.input.slice(0, mE.index))
+     function gk() {
+       for (; Hk._html5AudioPool.length < Hk.html5PoolSize;) {
+         const kk = new Audio;
+         kk._unlocked = !0, Hk._releaseHtml5Audio(kk)
+       }
+       for (const mk of Hk._howls)
+         if (!mk._webAudio)
+           for (const Gk of mk._getSoundIds()) {
+             var kk;
+             const Qk = null === (kk = mk._soundById(Gk)) || void 0 === kk ? void 0 : kk._node;
+             Qk && !Qk._unlocked && (Qk._unlocked = !0, Qk.load())
+           }
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4463-L4465` → after: `L99-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L99-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L99-L177) · [Before (L4463-L4465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L4463-L4465)

```diff
- 
-     function DE(EE, mE) {
-       return EE.index > 0 && new RegExp(`[${mE}]`).test(EE.input[EE.index - 1])
+     Hk._setup = function() {
+       if (null === Xk || void 0 === Xk || Xk.call(this), Hk.ctx && Hk.masterGain && ek.length > 0) {
+         const mk = ek;
+         ek = [];
+         for (const Gk of mk) try {
+           Gk()
+         } catch (kk) {
+           console.error("Audio output waiter failed", kk)
+         }
+       }
+     }, (0, xk.i)() && (Hk._unlockAudio = () => {
+       const kk = Hk.ctx;
+       if (Hk._audioUnlocked || !kk) return;
+       Hk.autoUnlock = !1;
+       const mk = kk.createBuffer(1, 1, 22050);
+       Hk._scratchBuffer = mk;
+ ... (63 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4468-L4499` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L180-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L180-L181) · [Before (L4468-L4499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L4468-L4499)

```diff
-     function qE(EE, mE, XE) {
-       return function(EE) {
-         return void 0 !== EE && "function" !== typeof EE
-       }(XE) ? function(EE, mE, XE) {
-         const uE = mE.flags.replace(/[gy]/g, ""),
-           OE = new RegExp(`[^${XE}](?:${mE.source})`, `${uE}g`),
-           pE = [],
-           lE = XE => {
-             const uE = XE.index + XE[0].length;
-             return ("" === XE[0] ? cE(EE, mE, uE) : uE) - 1
-           },
-           UE = new RegExp(`(?:${mE.source})`, `${uE}y`).exec(EE);
-         if (UE) {
-           if (pE.push(UE), !mE.global) return pE;
-           OE.lastIndex = lE(UE)
-         }
- ... (16 more removed lines; see GitHub link above)
+     function Ck() {
+       Hk._suspendTimer && (clearTimeout(Hk._suspendTimer), Hk._suspendTimer = null)
```

#### 11. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4502-L4506` → after: `L184-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L184-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L184-L189) · [Before (L4502-L4506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L4502-L4506)

```diff
-     function CE(EE, mE, XE, uE) {
-       let OE = "",
-         pE = 0;
-       for (const lE of qE(EE, mE, XE)) OE += EE.slice(pE, lE.index) + uE(lE), pE = lE.index + lE[0].length;
-       return OE + EE.slice(pE)
+     function Rk() {
+       const kk = Hk.ctx;
+       if (kk && "running" !== kk.state) {
+         if ("suspending" === Hk.state) return Hk._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
+         Ck(), kk.resume().then(Lk, (() => {}))
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4509-L4513` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L192-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L192-L193) · [Before (L4509-L4513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L4509-L4513)

```diff
-     function IE(EE, mE, XE) {
-       const uE = [];
-       let OE = 0;
-       for (const pE of qE(EE, mE, XE)) uE.push(EE.slice(OE, pE.index)), OE = pE.index + pE[0].length;
-       return [...uE, EE.slice(OE)]
+     function Pk() {
+       "suspending" !== Hk.state ? Lk() : Hk._resumeAfterSuspend = !0
```

#### 13. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4516` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L196) · [Before (L4516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L4516)

```diff
-     function cE(EE, mE, XE) {
+     function Lk() {
```

#### 14. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4518` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L198-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L198-L200) · [Before (L4518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L4518)

```diff
-       return XE + (mE.unicode && (null !== (uE = EE.codePointAt(XE)) && void 0 !== uE ? uE : 0) > 65535 ? 2 : 1)
+       Hk.state = "running";
+       for (const mk of Hk._howls) mk._emit("resume");
+       null === (kk = Hk._autoSuspend) || void 0 === kk || kk.call(Hk)
```

#### 15. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4520-L4524` → after: `L202-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L202-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L202-L205) · [Before (L4520-L4524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L4520-L4524)

```diff
-   },
-   54129: EE => {
-     function mE(EE) {
-       var mE = new Error("Cannot find module '" + EE + "'");
-       throw mE.code = "MODULE_NOT_FOUND", mE
+ 
+     function ik() {
+       var kk;
+       (Hk.volume(), Hk.ctx && Hk.autoUnlock) && (null === (kk = Hk._unlockAudio) || void 0 === kk || kk.call(Hk))
```

#### 16. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4526-L4535` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L207-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/132.js#L207-L210) · [Before (L4526-L4535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/132.js#L4526-L4535)

```diff
-     mE.keys = () => [], mE.resolve = mE, mE.id = 54129, EE.exports = mE
-   },
-   54081: () => {},
-   54118: () => {},
-   54103: () => {},
-   54136: () => {},
-   54114: () => {},
-   54107: () => {},
-   54094: () => {},
-   54123: () => {}
+     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
+       console.error("Button click sound failed to load", kk)
+     }))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4-L56` → after: `L5-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L5-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/133.js#L5-L163) · [Before (L4-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/133.js#L4-L56)

```diff
-   10056: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => cE,
-       h: () => LE,
-       j: () => IE,
-       m: () => ME
-     });
-     var uE = XE(86),
-       OE = XE(7934),
-       pE = XE(2032),
-       lE = XE(7930),
-       UE = XE(10063),
-       DE = XE(1441);
-     const qE = "shaderPackListingView",
-       CE = "shaderPackListingFilterOpen";
- 
- ... (37 more removed lines; see GitHub link above)
+   7852: (kk, mk, Gk) => {
+     var Qk;
+     ! function() {
+       var hk = function() {
+         this.init()
+       };
+       hk.prototype = {
+         init: function() {
+           var kk = this || ck;
+           return kk._counter = 1e3, kk._html5AudioPool = [], kk.html5PoolSize = 10, kk._codecs = {}, kk._howls = [], kk._muted = !1, kk._volume = 1, kk._canPlayEvent = "canplaythrough", kk._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, k … [truncated]
+         },
+         volume: function(kk) {
+           var mk = this || ck;
+           if (kk = parseFloat(kk), mk.ctx || nk(), "undefined" !== typeof kk && kk >= 0 && kk <= 1) {
+             if (mk._volume = kk, mk._muted) return mk;
+             mk.usingWebAudio && mk.masterGain.gain.setValueAtTime(kk, ck.ctx.currentTime);
+ ... (143 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L58-L68` → after: `L165-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L165-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/133.js#L165-L632) · [Before (L58-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/133.js#L58-L68)

```diff
-       }), [EE, mE]), {
-         isFavourite: EE => null === XE ? null : XE.has(EE),
-         toggle: function(mE) {
-           if (null === XE || lE.current.has(mE)) return;
-           lE.current.add(mE);
-           const uE = !XE.has(mE);
-           UE(mE, uE), (uE ? pE.b.favouriteShaderPack(EE, mE) : pE.b.unfavouriteShaderPack(EE, mE)).catch((EE => {
-             console.error("Failed to change a favourite shader pack", EE), UE(mE, !uE)
-           })).finally((() => {
-             lE.current.delete(mE)
-           }))
+       };
+       var ck = new hk,
+         xk = function(kk) {
+           kk.src && 0 !== kk.src.length ? this.init(kk) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       xk.prototype = {
+         init: function(kk) {
+           var mk = this;
+           return ck.ctx || nk(), mk._autoplay = kk.autoplay || !1, mk._format = "string" !== typeof kk.format ? kk.format : [kk.format], mk._html5 = kk.html5 || !1, mk._muted = kk.mute || !1, mk._loop = kk.loop || !1, mk._pool = kk.pool || 5, mk._preload = "boolean" !== typeof kk … [truncated]
+             method: kk.xhr && kk.xhr.method ? kk.xhr.method : "GET",
+             headers: kk.xhr && kk.xhr.headers ? kk.xhr.headers : null,
+             withCredentials: !(!kk.xhr || !kk.xhr.withCredentials) && kk.xhr.withCredentials
+           }, mk._duration = 0, mk._state = "unloaded", mk._sounds = [], mk._endTimers = {}, mk._queue = [], mk._playLock = !1, mk._onend = kk.onend ? [{
+             wj: kk.onend
+           }] : [], mk._onfade = kk.onfade ? [{
+             wj: kk.onfade
+ ... (452 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L141-L229` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L635-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/133.js#L635-L636) · [Before (L141-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/133.js#L141-L229)

```diff
- 
-     function PE(EE, mE) {
-       return EE.withFeatures.includes(mE) ? "with" : EE.withoutFeatures.includes(mE) ? "without" : null
-     }
- 
-     function oE(EE) {
-       return null === EE ? "with" : "with" === EE ? "without" : null
-     }
- 
-     function JE(EE) {
-       return "with" === EE ? "only" : null === EE ? "include" : void 0
-     }
- 
-     function TE(EE, mE) {
-       const XE = PE(EE, mE),
-         uE = EE => EE.filter((EE => EE !== mE));
- ... (73 more removed lines; see GitHub link above)
+       var Hk = function(kk) {
+         this._parent = kk, this.init()
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L231-L289` → after: `L638-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L638-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/133.js#L638-L737) · [Before (L231-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/133.js#L231-L289)

```diff
- 
-     function WE(EE) {
-       return Math.round(100 * Math.max(0, 1 - 1 / EE))
-     }
- 
-     function xE(EE, mE, XE, OE) {
-       const pE = [];
-       EE.isBanned && pE.push({
-         tone: "warning",
-         text: OE("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: lE
-       } = EE;
-       if (null === EE.brokenError || lE && !lE.error || pE.push({
- ... (43 more removed lines; see GitHub link above)
+       Hk.prototype = {
+         init: function() {
+           var kk = this,
+             mk = kk._parent;
+           return kk._muted = mk._muted, kk._loop = mk._loop, kk._volume = mk._volume, kk._rate = mk._rate, kk._seek = 0, kk.sj = !0, kk._ended = !0, kk._sprite = "__default", kk._id = ++ck._counter, mk._sounds.push(kk), kk.create(), kk
+         },
+         create: function() {
+           var kk = this,
+             mk = kk._parent,
+             Gk = ck._muted || kk._muted || kk._parent._muted ? 0 : kk._volume;
+           return mk._webAudio ? (kk._node = "undefined" === typeof ck.ctx.createGain ? ck.ctx.createGainNode() : ck.ctx.createGain(), kk._node.gain.setValueAtTime(Gk, ck.ctx.currentTime), kk._node.paused = !0, kk._node.connect(ck.masterGain)) : ck.noAudio || (kk._node = ck._obtai … [truncated]
+         },
+         reset: function() {
+           var kk = this,
+             mk = kk._parent;
+           return kk._muted = mk._muted, kk._loop = mk._loop, kk._volume = mk._volume, kk._rate = mk._rate, kk._seek = 0, kk._rateSeek = 0, kk.sj = !0, kk._ended = !0, kk._sprite = "__default", kk._id = ++ck._counter, kk
+ ... (84 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L291-L331` → after: `L739-L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L739-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/133.js#L739-L824) · [Before (L291-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/133.js#L291-L331)

```diff
-       const [pE, lE] = (0, uE.useState)(null !== (XE = OE.f.getItem(EE)) && void 0 !== XE ? XE : mE);
-       return [pE, mE => {
-         OE.f.setItem(EE, mE), lE(mE)
-       }]
-     }
-   },
-   7934: (EE, mE, XE) => {
-     XE.d(mE, {
-       B: () => lE,
-       E: () => uE,
-       H: () => cE,
-       J: () => CE,
-       N: () => yE,
-       Q: () => IE,
-       R: () => qE,
-       c: () => eE,
- ... (25 more removed lines; see GitHub link above)
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(kk) {
+         var mk = this;
+         if (!mk.ctx || !mk.ctx.listener) return mk;
+         for (var Gk = mk._howls.length - 1; Gk >= 0; Gk--) mk._howls[Gk].stereo(kk);
+         return mk
+       }, HowlerGlobal.prototype.pos = function(kk, mk, Gk) {
+         var Qk = this;
+         return Qk.ctx && Qk.ctx.listener ? (mk = "number" !== typeof mk ? Qk._pos[1] : mk, Gk = "number" !== typeof Gk ? Qk._pos[2] : Gk, "number" !== typeof kk ? Qk._pos : (Qk._pos = [kk, mk, Gk], "undefined" !== typeof Qk.ctx.listener.positionX ? (Qk.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(kk, mk, Gk, Qk, hk, ck) {
+         var xk = this;
+         if (!xk.ctx || !xk.ctx.listener) return xk;
+         var Hk = xk._orientation;
+         return mk = "number" !== typeof mk ? Hk[1] : mk, Gk = "number" !== typeof Gk ? Hk[2] : Gk, Qk = "number" !== typeof Qk ? Hk[3] : Qk, hk = "number" !== typeof hk ? Hk[4] : hk, ck = "number" !== typeof ck ? Hk[5] : ck, "number" !== typeof kk ? Hk : (xk._orientation = [kk, m … [truncated]
+       }, Howl.prototype.init = (kk = Howl.prototype.init, function(mk) {
+         var Gk = this;
+         return Gk._orientation = mk.orientation || [1, 0, 0], Gk._stereo = mk.stereo || null, Gk._pos = mk.pos || null, Gk._pannerAttr = {
+ ... (70 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L333-L358` → after: `L826-L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L826-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/133.js#L826-L891) · [Before (L333-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/133.js#L333-L358)

```diff
-       },
-       pE = ["popular", "updated", "newest"],
-       lE = 3,
-       UE = 32,
-       DE = 300;
- 
-     function qE(EE, mE) {
-       return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const CE = 64,
-       IE = 512,
-       cE = 18e5;
- 
-     function LE(EE) {
-       const mE = EE,
-         XE = null === mE || void 0 === mE ? void 0 : mE.files;
- ... (10 more removed lines; see GitHub link above)
+         for (var xk = ck._getSoundIds(hk), Hk = 0; Hk < xk.length; Hk++) {
+           var Jk = ck._soundById(xk[Hk]);
+           if (Jk) {
+             if ("number" !== typeof kk) return Jk._orientation;
+             Jk._orientation = [kk, Gk, Qk], Jk._node && (Jk._panner || (Jk._pos || (Jk._pos = ck._pos || [0, 0, -.5]), mk(Jk, "spatial")), "undefined" !== typeof Jk._panner.orientationX ? (Jk._panner.orientationX.setValueAtTime(kk, Howler.ctx.currentTime), Jk._panner.orientationY … [truncated]
+           }
+         }
+         return ck
+       }, Howl.prototype.pannerAttr = function() {
+         var kk, Gk, Qk, hk = this,
+           ck = arguments;
+         if (!hk._webAudio) return hk;
+         if (0 === ck.length) return hk._pannerAttr;
+         if (1 === ck.length) {
+           if ("object" !== typeof ck[0]) return (Qk = hk._soundById(parseInt(ck[0], 10))) ? Qk._pannerAttr : hk._pannerAttr;
+           kk = ck[0], "undefined" === typeof Gk && (kk.pannerAttr || (kk.pannerAttr = {
+ ... (50 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L360-L385` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/133.js#L893) · [Before (L360-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/133.js#L360-L385)

```diff
-     }
-     const eE = "Bloxdhub",
-       AE = "https://bloxdhub.com/shaders";
- 
-     function PE(EE) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(EE)}`
-     }
-     const oE = "Screenshot generation failed.",
-       JE = "Its screenshots couldn't be generated:";
- 
-     function TE(EE) {
-       var mE;
-       return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
-     }
- 
-     function yE(EE, mE) {
- ... (10 more removed lines; see GitHub link above)
+     }()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L4-L14) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L4-L6)

```diff
-   44109: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       ShaderPackCategory: () => Cm
+   7884: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => lk,
+       e: () => ek,
+       h: () => Xk,
+       j: () => Zk,
+       k: () => gk,
+       n: () => nk,
+       o: () => Uk,
+       r: () => jk,
+       v: () => Mk
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L8-L48` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L16-L20) · [Before (L8-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L8-L48)

```diff
-     var uE = XE(86),
-       OE = XE(1991),
-       pE = XE(1530),
-       lE = XE(129),
-       UE = XE(10098),
-       DE = XE(1048),
-       qE = XE(5758),
-       CE = XE(10127),
-       IE = XE(10115),
-       cE = XE(5777),
-       LE = XE(10120),
-       ME = XE(5782),
-       eE = XE(5801),
-       AE = XE(7930),
-       PE = XE(10135),
-       oE = XE(10156),
- ... (25 more removed lines; see GitHub link above)
+     var Qk = Gk(68),
+       hk = Gk(7888),
+       ck = Gk(1958),
+       xk = Gk(4786),
+       Hk = Gk(1355);
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L50-L52` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L22) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L50-L52)

```diff
-       none: {
-         title: "shaderPack:choiceNone",
-         subtitle: "shaderPack:noneSubtitle"
+         kind: "loading"
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L54-L68` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L24-L27) · [Before (L54-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L54-L68)

```diff
-       low: {
-         title: "shaderPack:choiceLow",
-         subtitle: "shaderPack:lowSubtitle"
-       },
-       high: {
-         title: "shaderPack:choiceHigh",
-         subtitle: "shaderPack:highSubtitle"
-       },
-       ultra: {
-         title: "shaderPack:choiceUltra",
-         subtitle: "shaderPack:ultraSubtitle"
-       },
-       custom: {
-         title: "shaderPack:choiceCustom",
-         subtitle: "shaderPack:customSubtitle"
+       dk = "own";
+     const Zk = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L70-L98` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L29-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L29-L34) · [Before (L70-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L70-L98)

```diff
-     };
- 
-     function sE(EE) {
-       let {
-         value: mE,
-         onChange: XE,
-         busy: uE,
-         presetsDisabled: OE,
-         lowOffered: pE = !1,
-         onlyNone: lE,
-         ownPackName: UE,
-         t: DE
-       } = EE;
-       const qE = HE.map((EE => {
-         const mE = iE[EE];
-         return {
- ... (13 more removed lines; see GitHub link above)
+       getState() {
+         return this.states
+       }
+       subscribe(kk) {
+         return this.listeners.add(kk), () => {
+           this.listeners.delete(kk)
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L139-L157` → after: `L37-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L37-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L37-L63) · [Before (L139-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L139-L157)

```diff
-     }
- 
-     function nE(EE) {
-       const mE = vE(),
-         XE = (0, fE.useNavigatePreserveSearch)(),
-         OE = (0, uE.useRef)(!1);
-       return uE => {
-         if ("newTab" !== EE) return "inPlace" === EE ? (mE(), void XE(uE)) : void(OE.current || (OE.current = !0, async function() {
-           const EE = "shaderPackListing:leaveGameToBrowse";
-           return gE.gameBridge.latest("connectedGame").replay ? (0, wE.c)(EE) : (0, wE.d)(EE)
-         }().then((EE => {
-           EE && (mE({
-             returnPath: "/",
-             leavesGame: !0
-           }), XE(uE))
-         })).finally((() => {
- ... (3 more removed lines; see GitHub link above)
+       load(kk, mk, Gk) {
+         kk !== this.userContext && (this.userContext = kk, this.states = new Map, this.fetching.clear(), this.generations.clear());
+         const Qk = this.states.get(mk);
+         if (this.fetching.has(mk) || "loaded" === (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && !Gk) return;
+         this.fetching.add(mk), "loaded" !== (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && this.set(mk, Jk);
+         const hk = mk === dk ? {} : {
+             dbId: mk
+           },
+           xk = this.generations.get(mk),
+           Hk = Gk => {
+             var Qk;
+             kk === this.userContext && (this.fetching.delete(mk), xk === this.generations.get(mk) && ("loaded" !== Gk.kind && "loaded" === (null === (Qk = this.states.get(mk)) || void 0 === Qk ? void 0 : Qk.kind) || this.set(mk, Gk)))
+           };
+         ck.b.makeSocialApiRequest("/social/creator-monetisation/status", kk, hk, {
+           retries: 2
+         }).then((kk => {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L159-L293` → after: `L65-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L65-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L65-L79) · [Before (L159-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L159-L293)

```diff
-     }
- 
-     function VE(EE) {
-       let {
-         to: mE,
-         className: XE,
-         children: uE
-       } = EE;
-       const OE = GE(),
-         pE = vE(),
-         lE = nE(OE);
-       return "leaveGame" === OE ? (0, SE.jsx)("a", {
-         className: XE,
-         role: "link",
-         tabIndex: 0,
-         "data-pad-focusable": !0,
- ... (119 more removed lines; see GitHub link above)
+       answered(kk, mk) {
+         kk === this.userContext && (this.setAnswer(mk.dbId, mk), this.setAnswer(dk, mk))
+       }
+       setAnswer(kk, mk) {
+         var Gk;
+         this.generations.set(kk, (null !== (Gk = this.generations.get(kk)) && void 0 !== Gk ? Gk : 0) + 1), this.set(kk, {
+           kind: "loaded",
+           status: mk
+         })
+       }
+       set(kk, mk) {
+         this.states = new Map(this.states).set(kk, mk);
+         for (const Gk of this.listeners) Gk()
+       }
+     };
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L297-L304` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L84-L85) · [Before (L297-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L297-L304)

```diff
-         pack: mE,
-         keptAside: XE,
-         removeDisabled: uE,
-         dF: pE,
-         paused: lE,
-         t: UE,
-         ...DE
-       } = EE;
+         refresh: Gk = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
```

#### 9. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L306-L358` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L87-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L87-L89) · [Before (L306-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L306-L358)

```diff
-         name: qE,
-         author: CE,
-         description: IE
-       } = mE.manifest;
-       return (0, SE.jsxs)("div", {
-         className: kE()("SettingBox ShaderPackSummary", {
-           KeptAside: XE
-         }),
-         children: [(0, SE.jsxs)("div", {
-           className: "ShaderPackSummaryHeader",
-           children: [(0, SE.jsxs)("div", {
-             children: [(0, SE.jsx)("div", {
-               className: "ShaderPackName",
-               children: qE
-             }), CE && (0, SE.jsx)("div", {
-               className: "ShaderPackAuthor",
- ... (37 more removed lines; see GitHub link above)
+         userContext: hk,
+         isUserContextUpdating: ck
+       } = (0, Hk.b)(), jk = null !== kk && void 0 !== kk ? kk : dk, Mk = (0, xk.e)(Zk);
```

#### 10. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L360-L364` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L91-L92) · [Before (L360-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L360-L364)

```diff
-         function mE() {
-           XE(EE())
-         }
-         return mE(), (0, eE.subscribeShaderPackPresetV2)(mE)
-       }), [EE]), mE
+         ck || Zk.load(hk, jk, Gk)
+       }), [hk, ck, jk, Gk]), null !== (mk = Mk.get(jk)) && void 0 !== mk ? mk : Jk
```

#### 11. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L367-L369` → after: `L95-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L95-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L95-L138) · [Before (L367-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L367-L369)

```diff
-     function qm(EE) {
-       return null !== EE && void 0 === EE.preset ? EE : null
-     }
+     function Mk(kk, mk) {
+       const Gk = jk();
+       return mk || !kk ? mk : "loaded" === Gk.kind ? null !== Gk.status.tab : null
+     }
+     const nk = hk.e ? {
+       icon: "file-lines",
+       labelKey: "creatorMonetise:accept",
+       lineKey: "creatorMonetise:acceptLine"
+     } : {
+       icon: "sparkle",
+       labelKey: "creatorMonetise:enableButton",
+       lineKey: "creatorMonetise:enableLine"
+     };
+     const ek = new class {
+         constructor() {
+           this.prefetched = null
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L371-L375` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L140) · [Before (L371-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L371-L375)

```diff
-     function Cm(EE) {
-       var mE;
-       let {
-         setApplySettingsCallback: XE
-       } = EE;
+     function Uk(kk, mk) {
```

#### 13. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L377-L399` → after: `L142-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L142-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L142-L148) · [Before (L377-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L377-L399)

```diff
-         t: JE
-       } = (0, pE.F)(), TE = nE(GE()), [yE, bE] = (0, uE.useState)(null), HE = Dm(eE.shaderPackPresetV2ShowsLow) && null === yE, zE = Dm(eE.shaderPackPresetV2OffersLow), iE = (0, uE.useRef)(!1);
-       (0, uE.useEffect)((() => {
-         HE && (iE.current = !0)
-       }), [HE]);
-       const [BE, fE] = (0, uE.useState)(null), [KE, gE] = (0, uE.useState)(null), [WE, xE] = (0, uE.useState)(null), [NE] = (0, uE.useState)(DE.j), [FE, wE] = (0, uE.useState)(!1), [vE, YE] = (0, uE.useState)(!0), [kE, rE] = (0, uE.useState)(!1), ZE = (0, Om.d)(), [dE, aE] = (0,  … [truncated]
-         loading: tE,
-         error: Em,
-         setError: Cm,
-         onFiles: Im
-       } = (0, RE.h)((async EE => {
-         const mE = await (0, UE.loadPageShaderPackCompiler)();
-         if (!mE) return void Cm(JE("shaderPack:compilerUnavailable"));
-         gE(mE);
-         const XE = (0, CE.toStoredShaderPack)(EE, await (0, IE.m)(mE, EE.files));
-         await (0, CE.saveShaderPack)(XE, mE) ? (fE(null), bE(XE), cm(yE, XE, mE)) : Cm(JE("shaderPack:saveFailed"))
- ... (7 more removed lines; see GitHub link above)
+         userContext: Gk
+       } = (0, Hk.b)(), ck = null !== kk.agreement ? 0 : Xk.filter((mk => !kk.requirements[mk])).length, xk = mk && 0 === ck;
+       return (0, Qk.useEffect)((() => {
+         if (xk && hk.e) return ek.prefetch(Gk)
+       }), [xk, Gk]), {
+         unmetCount: ck,
+         canAccept: xk
```

#### 14. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L572-L602` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L152-L155) · [Before (L572-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L572-L602)

```diff
-     function UE(EE) {
-       let {
-         diagnostics: mE,
-         more: XE = 0,
-         t: uE
-       } = EE;
-       return (0, pE.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [mE.map(((EE, mE) => {
-           const XE = (0, OE.f)(EE),
-             UE = function(EE, mE) {
-               const XE = (0, OE.d)(null !== EE && void 0 !== EE ? EE : []);
-               if (0 === XE.length) return null;
-               return XE.map((EE => EE.map((EE => mE(lE[EE]))).join(", "))).join("; ")
-             }(EE.variants, uE);
-           return (0, pE.jsxs)("li", {
- ... (15 more removed lines; see GitHub link above)
+     function gk(kk, mk) {
+       var Gk;
+       return kk("creatorMonetise:creatorTitle", {
+         name: null !== (Gk = mk.name) && void 0 !== Gk ? Gk : mk.dbId
```

#### 15. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L605-L622` → after: `L158-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L158-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L158-L162) · [Before (L605-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L605-L622)

```diff
- 
-     function DE(EE) {
-       let {
-         className: mE,
-         label: XE,
-         diagnostics: OE,
-         t: lE
-       } = EE;
-       return 0 === OE.length ? null : (0, pE.jsxs)(pE.Fragment, {
-         children: [(0, pE.jsxs)("div", {
-           className: mE,
-           children: [(0, pE.jsx)(uE.d, {
-             name: "triangle-exclamation"
-           }), " ", lE(XE)]
-         }), (0, pE.jsx)(UE, {
-           diagnostics: OE,
- ... (2 more removed lines; see GitHub link above)
+     async function lk(kk, mk) {
+       return await ck.b.makeSocialApiRequest("/social/creator-monetisation/accept", kk, {
+         agreementVersion: mk
+       }, {
+         retries: 1
```

#### 16. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L626` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L166) · [Before (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L626)

```diff
-   10083: (EE, mE, XE) => {
+   9507: (kk, mk, Gk) => {
```

#### 17. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L629` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L169-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L169-L170) · [Before (L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L629)

```diff
-       h: () => AE
+       g: () => ck,
+       k: () => hk
```

#### 18. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L631-L642` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L172) · [Before (L631-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L631-L642)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(8038),
-       UE = XE(2001),
-       DE = XE(1897),
-       qE = XE(1530),
-       CE = XE(10089),
-       IE = XE(6197),
-       cE = XE(8089),
-       LE = XE(8091),
-       ME = XE(1412);
+     var Qk = Gk(68);
```

#### 19. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L644` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L174) · [Before (L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L644)

```diff
-     function eE(EE) {
+     function hk(kk, mk, Gk, hk) {
```

#### 20. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L646-L663` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L176-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L176-L179) · [Before (L646-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L646-L663)

```diff
-         busy: mE,
-         disabled: XE,
-         onFiles: uE,
-         footer: OE
-       } = EE;
-       const {
-         t: CE
-       } = (0, qE.F)(), {
-         getRootProps: IE,
-         getInputProps: cE,
-         isDragActive: eE,
-         open: AE
-       } = (0, lE.d)({
-         onDrop: uE,
-         noClick: !0,
-         noKeyboard: !0,
- ... (2 more removed lines; see GitHub link above)
+         keepOnReload: ck
+       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       const [xk, Hk] = (0, Qk.useState)({
+         status: "loading"
```

#### 21. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L665-L669` → after: `L181-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L181-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L181-L189) · [Before (L665-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L665-L669)

```diff
-       return (0, ME.jsxs)("div", {
-         ...IE({
-           className: pE()("ShaderPackDropZone", {
-             ActiveDrag: eE,
-             Disabled: XE
+       (0, Qk.useEffect)((() => {
+         if (!Gk) return;
+         let mk = !1;
+         return Hk((kk => "loaded" === kk.status && !0 === (null === ck || void 0 === ck ? void 0 : ck(kk.data)) ? kk : {
+           status: "loading"
+         })), kk().then((kk => {
+           mk || Hk({
+             status: "loaded",
+             data: kk
```

#### 22. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L671-L674` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L191-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L191-L193) · [Before (L671-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L671-L674)

```diff
-         }),
-         children: [(0, ME.jsx)("input", {
-           ...cE({
-             webkitdirectory: "true"
+         })).catch((kk => {
+           console.error(hk, kk), mk || Hk({
+             status: "error"
```

#### 23. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L676-L700` → after: `L195-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L195-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L195-L204) · [Before (L676-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L676-L700)

```diff
-         }), (0, ME.jsxs)("div", {
-           className: "ShaderPackDropZoneBody",
-           children: [mE && (0, ME.jsx)(UE.b, {}), !mE && (0, ME.jsxs)(ME.Fragment, {
-             children: [(0, ME.jsx)("div", {
-               className: "ShaderPackDropZoneIcon",
-               children: (0, ME.jsx)(DE.d, {
-                 name: "up-from-bracket"
-               })
-             }), (0, ME.jsx)("div", {
-               className: "ShaderPackDropZoneInstructions",
-               children: CE((0, LE.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
-             }), (0, ME.jsx)(LE.d, {
-               disabled: XE,
-               openFolderPicker: AE,
-               onFiles: uE
-             })]
- ... (9 more removed lines; see GitHub link above)
+         })), () => {
+           mk = !0
+         }
+       }), [Gk, ...mk]);
+       return [xk, (0, Qk.useCallback)((kk => {
+         Hk((mk => "loaded" === mk.status ? {
+           status: "loaded",
+           data: kk(mk.data)
+         } : mk))
+       }), [])]
```

#### 24. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L703-L723` → after: `L207-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L207-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L207-L213) · [Before (L703-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L703-L723)

```diff
-     function AE(EE) {
-       const {
-         t: mE
-       } = (0, qE.F)(), [XE, OE] = (0, uE.useState)(!1), [pE, lE] = (0, uE.useState)(null), UE = (0, uE.useRef)(!1);
-       return {
-         loading: XE,
-         error: pE,
-         setError: lE,
-         onFiles: async function(XE) {
-           if (!UE.current) {
-             UE.current = !0, OE(!0), lE(null);
-             try {
-               await EE(await (0, CE.b)(XE))
-             } catch (uE) {
-               uE instanceof IE.e ? lE((0, cE.h)(mE, uE.translationKey, uE.params)) : (console.error("Failed to load the shader pack", uE), lE(mE("shaderPack:unexpectedError")))
-             } finally {
- ... (5 more removed lines; see GitHub link above)
+     function ck(kk, mk, Gk, Qk) {
+       return hk(kk, mk, Gk, Qk)[0]
+     }
+ 
+     function xk() {
+       for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
+       return mk.some((kk => "error" === kk.status)) ? "error" : mk.some((kk => "loading" === kk.status)) ? "loading" : "ready"
```

#### 25. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L726` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L216) · [Before (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L726)

```diff
-   10135: (EE, mE, XE) => {
+   7888: (kk, mk, Gk) => {
```

#### 26. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L730-L752` → after: `L220-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L220-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L220-L222) · [Before (L730-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L730-L752)

```diff
-     var uE = XE(86),
-       OE = XE(7934),
-       pE = XE(1530),
-       lE = XE(7930),
-       UE = XE(1412);
-     const DE = "\ue000",
-       qE = "\ue001",
-       CE = new RegExp(`([${DE}${qE}])`);
- 
-     function IE(EE) {
-       let {
-         href: mE,
-         text: XE
-       } = EE;
-       return (0, UE.jsx)("a", {
-         className: "ShaderPackHelpLink",
- ... (7 more removed lines; see GitHub link above)
+     const Qk = !0
+   },
+   7858: (kk, mk, Gk) => {
```

#### 27. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L754-L774` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L224-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L224-L226) · [Before (L754-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L754-L774)

```diff
-       let {
-         className: mE
-       } = EE;
-       const {
-         t: XE
-       } = (0, pE.F)(), cE = XE("shaderPackListing:bloxdhubHelp", {
-         site: DE,
-         docs: qE
-       }).split(CE);
-       return (0, UE.jsx)("p", {
-         className: mE,
-         children: cE.map(((EE, mE) => EE === DE ? (0, UE.jsx)(IE, {
-           href: OE.f,
-           text: OE.c
-         }, mE) : EE === qE ? (0, UE.jsx)(IE, {
-           href: lE.e,
- ... (5 more removed lines; see GitHub link above)
+       return {
+         notAfter: kk
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L779-L795` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L229) · [Before (L779-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L779-L795)

```diff
-       $: () => xE,
-       B: () => FE,
-       F: () => eE,
-       G: () => oE,
-       K: () => SE,
-       M: () => IE,
-       Q: () => sE,
-       T: () => AE,
-       V: () => NE,
-       W: () => WE,
-       X: () => lE,
-       ab: () => qE,
-       cb: () => UE,
-       db: () => KE,
-       e: () => DE,
-       eb: () => gE,
- ... (1 more removed lines; see GitHub link above)
+       c: () => Jk,
```

#### 29. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L799-L800` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L232-L234) · [Before (L799-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L799-L800)

```diff
-       l: () => PE,
-       p: () => LE,
+       m: () => Qk,
+       o: () => hk,
+       q: () => ck,
```

#### 30. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L803-L804` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L237) · [Before (L803-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L803-L804)

```diff
-       v: () => ME,
-       x: () => BE
+       t: () => jk
```

#### 31. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L806-L811` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L239-L240) · [Before (L806-L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L806-L811)

```diff
-     var uE = XE(7934),
-       OE = XE(739),
-       pE = XE(7054);
-     const lE = "/shader-packs",
-       UE = `${lE}/publish`,
-       DE = "/docs/shaders";
+     const hk = Qk("\\w$."),
+       ck = Qk("\\w.,");
```

#### 32. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L814-L830` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L243) · [Before (L814-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L814-L830)

```diff
-       return `${lE}/${encodeURIComponent(EE)}`
-     }
-     let CE = null;
- 
-     function IE(EE) {
-       CE = {
-         path: EE,
-         onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
-       }
-     }
- 
-     function cE() {
-       return CE
-     }
- 
-     function LE() {
- ... (1 more removed lines; see GitHub link above)
+       return mk => Jk(mk, kk)
```

#### 33. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L834` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L247) · [Before (L834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L834)

```diff
-       return EE.playerHasRank("developer") || EE.playerHasRank("admin")
+       return mk => !kk.test(mk.input.slice(0, mk.index))
```

#### 34. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L847` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L251) · [Before (L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L847)

```diff
-       return EE.withFeatures.includes(mE) ? "with" : EE.withoutFeatures.includes(mE) ? "without" : null
+       return kk.index > 0 && new RegExp(`[${mk}]`).test(kk.input[kk.index - 1])
```

#### 35. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L850-L855` → after: `L254-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L254-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L254-L285) · [Before (L850-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L850-L855)

```diff
-     function oE(EE) {
-       return null === EE ? "with" : "with" === EE ? "without" : null
-     }
- 
-     function JE(EE) {
-       return "with" === EE ? "only" : null === EE ? "include" : void 0
+     function dk(kk, mk, Gk) {
+       return function(kk) {
+         return void 0 !== kk && "function" !== typeof kk
+       }(Gk) ? function(kk, mk, Gk) {
+         const Qk = mk.flags.replace(/[gy]/g, ""),
+           hk = new RegExp(`[^${Gk}](?:${mk.source})`, `${Qk}g`),
+           ck = [],
+           xk = Gk => {
+             const Qk = Gk.index + Gk[0].length;
+             return ("" === Gk[0] ? Mk(kk, mk, Qk) : Qk) - 1
+           },
+           Hk = new RegExp(`(?:${mk.source})`, `${Qk}y`).exec(kk);
+         if (Hk) {
+           if (ck.push(Hk), !mk.global) return ck;
+           hk.lastIndex = xk(Hk)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L858-L864` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L288-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L288-L292) · [Before (L858-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L858-L864)

```diff
-     function TE(EE, mE) {
-       const XE = PE(EE, mE),
-         uE = EE => EE.filter((EE => EE !== mE));
-       return {
-         withFeatures: null === XE ? [...EE.withFeatures, mE] : uE(EE.withFeatures),
-         withoutFeatures: "with" === XE ? [...EE.withoutFeatures, mE] : uE(EE.withoutFeatures)
-       }
+     function Zk(kk, mk, Gk, Qk) {
+       let hk = "",
+         ck = 0;
+       for (const xk of dk(kk, mk, Gk)) hk += kk.slice(ck, xk.index) + Qk(xk), ck = xk.index + xk[0].length;
+       return hk + kk.slice(ck)
```

#### 37. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L874-L887` → after: `L295-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L295-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L295-L299) · [Before (L874-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L874-L887)

```diff
-     function SE(EE) {
-       var mE, XE, OE;
-       const lE = EE.get(yE),
-         UE = (null !== (mE = EE.get(HE)) && void 0 !== mE ? mE : QE).split(","),
-         DE = EE.get(jE);
-       return {
-         section: "favourites" === lE || "mine" === lE ? lE : "explore",
-         sort: null !== (XE = uE.w.find((mE => mE === EE.get(bE)))) && void 0 !== XE ? XE : zE,
-         withFeatures: eE.filter((EE => UE.includes(EE) && !UE.includes(`-${EE}`))),
-         withoutFeatures: eE.filter((EE => UE.includes(`-${EE}`))),
-         searchQuery: (null === (OE = EE.get(hE)) || void 0 === OE ? void 0 : OE.slice(0, uE.J)) || null,
-         pageNumber: (0, pE.e)(EE.get(pE.b)),
-         banned: "only" === DE ? "with" : "include" === DE ? null : "without"
-       }
+     function jk(kk, mk, Gk) {
+       const Qk = [];
+       let hk = 0;
+       for (const ck of dk(kk, mk, Gk)) Qk.push(kk.slice(hk, ck.index)), hk = ck.index + ck[0].length;
+       return [...Qk, kk.slice(hk)]
```

#### 38. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L890` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L302) · [Before (L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L890)

```diff
-     function iE(EE, mE) {
+     function Mk(kk, mk, Gk) {
```

#### 39. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L892-L893` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L304) · [Before (L892-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L892-L893)

```diff
-       const uE = fE(mE);
-       (0, pE.f)(EE, yE, "explore" === mE.section ? null : mE.section), (0, pE.f)(EE, bE, mE.sort === zE ? null : mE.sort), (0, pE.f)(EE, HE, uE === QE ? null : uE), (0, pE.f)(EE, hE, mE.searchQuery), (0, pE.f)(EE, jE, null !== (XE = JE(mE.banned)) && void 0 !== XE ? XE : null), ( … [truncated]
+       return Gk + (mk.unicode && (null !== (Qk = kk.codePointAt(Gk)) && void 0 !== Qk ? Qk : 0) > 65535 ? 2 : 1)
```

#### 40. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L897-L937` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L317) · [Before (L897-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L897-L937)

```diff
-       const mE = new URLSearchParams;
-       return iE(mE, {
-         section: "explore",
-         sort: zE,
-         withFeatures: "strict" === EE ? [EE] : [EE, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${lE}?${mE.toString()}`
-     }
- 
-     function RE(EE) {
-       return fE(EE) === QE
-     }
- 
- ... (25 more removed lines; see GitHub link above)
+       return kk.split(" / ").pop()
```

#### 41. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L940-L975` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L320-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L320-L321) · [Before (L940-L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L940-L975)

```diff
-     function xE(EE, mE, XE, OE) {
-       const pE = [];
-       EE.isBanned && pE.push({
-         tone: "warning",
-         text: OE("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: lE
-       } = EE;
-       if (null === EE.brokenError || lE && !lE.error || pE.push({
-           tone: "warning",
-           text: OE("shaderPackListing:ownerBroken"),
-           detail: EE.brokenError
-         }), null !== lE && void 0 !== lE && lE.error) pE.push({
-         tone: "warning",
- ... (20 more removed lines; see GitHub link above)
+     function ck(kk, mk) {
+       return /^-?\d+$/.test(mk) ? `${kk} ${mk}` : mk
```

#### 42. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L978-L979` → after: `L324-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L324-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L324-L327) · [Before (L978-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L978-L979)

```diff
-     function NE(EE) {
-       return Math.max(1, Math.round(EE / 1024))
+     function xk(kk, mk) {
+       for (const [Gk, hk] of Object.entries(kk))
+         if (Gk !== Qk.e)
+           for (const [kk, Qk] of Object.entries(hk)) mk(Gk, kk, Qk)
```

#### 43. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L982-L983` → after: `L330-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L330-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L330-L333) · [Before (L982-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L982-L983)

```diff
-     function FE(EE, mE, XE) {
-       return EE instanceof OE.d && EE.errorMessageForUser ? EE.errorMessageForUser : mE(XE)
+     function Hk(kk, mk) {
+       xk(kk, ((kk, Gk, Qk) => {
+         for (const [hk, ck] of Object.entries(Qk)) mk(kk, Gk, hk, ck)
+       }))
```

#### 44. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L986` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L336) · [Before (L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L986)

```diff
-   10115: (EE, mE, XE) => {
+   9586: (kk, mk, Gk) => {
```

#### 45. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L989-L990` → after: `L339-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L339-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L339-L342) · [Before (L989-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L989-L990)

```diff
-       i: () => LE,
-       m: () => IE
+       f: () => dk,
+       j: () => Jk,
+       k: () => Hk,
+       n: () => jk
```

#### 46. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L992-L998` → after: `L344-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L344-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L344-L347) · [Before (L992-L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L992-L998)

```diff
-     var uE = XE(5741),
-       OE = XE(10120),
-       pE = XE(10127),
-       lE = XE(5810),
-       UE = XE(803);
-     const DE = 100,
-       qE = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var Qk = Gk(9522),
+       hk = Gk(9578);
+     const ck = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
+       xk = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;
```

#### 47. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1001-L1012` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L350) · [Before (L1001-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1001-L1012)

```diff
-       var mE;
-       const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
-         uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
-       return uE ? {
-         forWarnings: uE,
-         errors: XE,
-         warnings: []
-       } : {
-         forWarnings: uE,
-         errors: EE.errors,
-         warnings: XE
-       }
+       return (0, Qk.y)(kk).some((kk => ck.test(kk)))
```

#### 48. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1016-L1063` → after: `L354-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L354-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L354-L407) · [Before (L1016-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1016-L1063)

```diff
-       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, UE.w)();
-       return cE(EE, EE.WG(mE, (0, lE.shaderPackTextures)()), XE, uE)
-     }
-     async function cE(EE, mE, XE, OE) {
-       if (mE.errors.length > 0) return ME(EE, mE.errors, mE);
-       const pE = await
-       function(EE) {
-         return (0, UE.e)(EE, "validate the shader pack")
-       }(OE);
-       if (!pE) return null;
-       if (void 0 !== XE && (0, uE.t)(XE)) return ME(EE, [], mE);
-       const lE = await async function(EE) {
-         try {
-           return await EE.requestDevice()
-         } catch (mE) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", mE), null
- ... (32 more removed lines; see GitHub link above)
+       const Qk = new Map(kk.map((kk => [kk.name, kk]))),
+         ck = Qk.get((0, hk.n)(mk)),
+         xk = Qk.get((0, hk.n)(Gk)),
+         Jk = new Map,
+         dk = kk.filter((kk => {
+           const mk = Jk.get(kk.type),
+             Gk = null !== mk && void 0 !== mk ? mk : Hk(kk.type);
+           return Jk.set(kk.type, Gk), Gk
+         })).sort(((kk, mk) => {
+           var Gk, Qk;
+           return (null !== (Gk = mk.players) && void 0 !== Gk ? Gk : -1) - (null !== (Qk = kk.players) && void 0 !== Qk ? Qk : -1) || kk.timeMs - mk.timeMs || kk.name.localeCompare(mk.name)
+         }));
+       if (void 0 === ck || void 0 === xk || ck.timeMs > xk.timeMs) return {
+         window: null,
+         atStep: [],
+         elsewhere: []
+ ... (38 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1066` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L410-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L410-L411) · [Before (L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1066)

```diff
-     async function LE(EE, mE) {
+ 
+     function dk(kk) {
```

#### 50. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1068-L1080` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L413-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L413-L414) · [Before (L1068-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1068-L1080)

```diff
-       let DE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mE.WG((0, pE.storedShaderPackFiles)(EE), (0, lE.shaderPackTextures)());
-       if (!(0, pE.shaderPackNeedsCheck)(EE, mE) || (0, pE.isOtherApiVersion)(EE) || null !== (XE = EE.validation) && void 0 !== XE && XE.failedInGame) return EE;
-       const qE = await cE(mE, DE(), (0, OE.shippedPresetOf)(EE), (0, UE.w)());
-       if (!qE) return EE;
-       const CE = !1 === (null === (uE = EE.validation) || void 0 === uE ? void 0 : uE.ok) && !EE.validation.fromRecheck,
-         IE = {
-           ...EE,
-           validation: CE ? qE : {
-             ...qE,
-             fromRecheck: !0
-           }
-         };
-       return await (0, pE.replaceShaderPack)(EE, IE, mE) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IE
+       const [Qk] = kk.atStep, [hk] = kk.elsewhere;
+       return void 0 === Qk ? null : void 0 === hk || (null !== (mk = Qk.players) && void 0 !== mk ? mk : -1) >= (null !== (Gk = hk.players) && void 0 !== Gk ? Gk : -1) ? Qk : null
```

#### 51. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1083-L1091` → after: `L417-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L417-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L417-L427) · [Before (L1083-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1083-L1091)

```diff
-     function ME(EE, mE, XE) {
-       return {
-         headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
-         ok: 0 === mE.length,
-         errors: mE.slice(0, DE),
-         moreErrors: Math.max(0, mE.length - DE),
-         offInStrict: XE.offInStrict,
-         warnings: XE.warnings
-       }
+     function Zk(kk) {
+       const mk = kk => {
+           const mk = kk.name.length > kk.type.length ? (0, Qk.y)(kk.name.slice(kk.type.length)).slice(0, 1) : [];
+           return (mk.length > 0 ? mk : (0, Qk.y)(kk.type)).filter((kk => !ck.test(kk) && !xk.test(kk) && !/^\d+$/.test(kk))).map(jk)
+         },
+         Gk = new Set(kk.atStep.flatMap(mk));
+       return new Set(kk.elsewhere.flatMap(mk).filter((kk => !Gk.has(kk))))
+     }
+ 
+     function jk(kk) {
+       return kk.length > 3 && kk.endsWith("s") && !kk.endsWith("ss") ? kk.slice(0, -1) : kk
```

#### 52. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1094` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L430) · [Before (L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1094)

```diff
-   7934: (EE, mE, XE) => {
+   9517: (kk, mk, Gk) => {
```

#### 53. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1106` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L434) · [Before (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1106)

```diff
-       h: () => LE,
+       g: () => xk,
```

#### 54. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1108-L1109` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L436) · [Before (L1108-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1108-L1109)

```diff
-       j: () => ME,
-       l: () => HE,
+       k: () => Hk,
```

#### 55. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1111-L1114` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L438) · [Before (L1111-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1111-L1114)

```diff
-       r: () => OE,
-       u: () => bE,
-       w: () => pE,
-       z: () => UE
+       q: () => Jk
```

#### 56. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1116-L1141` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L440-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L440-L443) · [Before (L1116-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1116-L1141)

```diff
-     const uE = ["forest", "desert", "water", "night", "cave"];
-     const OE = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       pE = ["popular", "updated", "newest"],
- ... (10 more removed lines; see GitHub link above)
+     const Qk = "All Game Categories",
+       hk = 120,
+       ck = 200,
+       xk = 500;
```

#### 57. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1144-L1146` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L446) · [Before (L1144-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1144-L1146)

```diff
-       const mE = EE,
-         XE = null === mE || void 0 === mE ? void 0 : mE.files;
-       return "number" === typeof(null === mE || void 0 === mE ? void 0 : mE.apiVersion) && "string" === typeof mE.name && (null === mE.author || "string" === typeof mE.author) && (void 0 === mE.keepCircleShadows || "boolean" === typeof mE.keepCircleShadows) && "object" === typeof … [truncated]
+       return JSON.stringify([kk.game_category_id, kk.event_type, kk.event_value])
```

#### 58. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1150-L1155` → after: `L450-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L450-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L450-L466) · [Before (L1150-L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1150-L1155)

```diff
-       return {
-         apiVersion: mE.apiVersion,
-         name: EE.name,
-         author: EE.ownerName,
-         description: EE.description || null,
-         keepCircleShadows: !0 === mE.keepCircleShadows
+       const Gk = new Map,
+         Qk = new Map;
+       kk.forEach((kk => {
+         Gk.set(kk, 0), Qk.set(kk, [])
+       })), mk.forEach((kk => {
+         var mk, hk;
+         Gk.set(kk.toKey, (null !== (mk = Gk.get(kk.toKey)) && void 0 !== mk ? mk : 0) + 1), null === (hk = Qk.get(kk.fromKey)) || void 0 === hk || hk.push(kk.toKey)
+       }));
+       const hk = kk.filter((kk => 0 === Gk.get(kk))),
+         ck = [];
+       for (let Hk = 0; Hk < hk.length; Hk++) {
+         var xk;
+         const kk = hk[Hk];
+         ck.push(kk), null === (xk = Qk.get(kk)) || void 0 === xk || xk.forEach((kk => {
+           const mk = Gk.get(kk) - 1;
+           Gk.set(kk, mk), 0 === mk && hk.push(kk)
+ ... (1 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1168-L1169` → after: `L472-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L472-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L472-L478) · [Before (L1168-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1168-L1169)

```diff
-       var mE;
-       return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
+       let mk = 3735928559,
+         Gk = 1103547991;
+       for (let Qk = 0; Qk < kk.length; Qk++) {
+         const hk = kk.charCodeAt(Qk);
+         mk = Math.imul(mk ^ hk, 2654435761), Gk = Math.imul(Gk ^ hk, 1597334677)
+       }
+       return mk = Math.imul(mk ^ mk >>> 16, 2246822507) ^ Math.imul(Gk ^ Gk >>> 13, 3266489909), Gk = Math.imul(Gk ^ Gk >>> 16, 2246822507) ^ Math.imul(mk ^ mk >>> 13, 3266489909), (4294967296 * (2097151 & Gk) + (mk >>> 0)).toString(36)
```

#### 60. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1173-L1181` → after: `L482-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L482-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L482-L495) · [Before (L1173-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1173-L1181)

```diff
-       return `shaderPacks/${EE}/${mE}.json`
-     }
- 
-     function bE(EE, mE, XE, uE) {
-       return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
-     }
- 
-     function HE(EE, mE, XE, uE) {
-       return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
+       const Gk = new Map;
+       kk.forEach((kk => {
+         Gk.set(kk, [])
+       })), mk.forEach((kk => {
+         var mk;
+         null === (mk = Gk.get(kk.toKey)) || void 0 === mk || mk.push(kk.fromKey)
+       }));
+       const Qk = new Map;
+       for (const xk of null !== (hk = Jk(kk, mk)) && void 0 !== hk ? hk : []) {
+         var hk, ck;
+         const kk = (null !== (ck = Gk.get(xk)) && void 0 !== ck ? ck : []).map((kk => Qk.get(kk))).sort();
+         Qk.set(xk, dk(JSON.stringify([xk, kk])))
+       }
+       return Qk
```

#### 61. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1183` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L497-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/134.js#L497-L498) · [Before (L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/134.js#L1183)

```diff
-   }
+   },
+   7901: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4-L11) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L4)

```diff
-   38499: (EE, mE, XE) => {
+   54661: kk => {
+     function mk(kk) {
+       var mk = new Error("Cannot find module '" + kk + "'");
+       throw mk.code = "MODULE_NOT_FOUND", mk
+     }
+     mk.keys = () => [], mk.resolve = mk, mk.id = 54661, kk.exports = mk
+   },
+   54725: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L6` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L13-L14) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L6)

```diff
-       startHarnessShaderPack: () => IE
+       b: () => Qk,
+       c: () => hk
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L8-L79` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L16-L19) · [Before (L8-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L8-L79)

```diff
-     var uE = XE(7934),
-       OE = XE(5769),
-       pE = XE(5755),
-       lE = XE(10098),
-       UE = XE(5766),
-       DE = XE(5726),
-       qE = XE(5810),
-       CE = XE(10115);
-     async function IE(EE, mE) {
-       const {
-         stored: XE,
-         info: IE
-       } = await async function(EE, mE) {
-         const XE = await async function(EE) {
-           const mE = await fetch(EE);
-           if (!mE.ok) throw new Error(`Couldn't fetch the shader pack at ${EE}: HTTP ${mE.status}`);
- ... (56 more removed lines; see GitHub link above)
+     const Qk = "Sends one question to the AI",
+       hk = {
+         title: Qk,
+         "data-asks-ai": !0
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L90` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L22) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L90)

```diff
-   10115: (EE, mE, XE) => {
+   54637: (kk, mk, Gk) => {
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L92-L94` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L24) · [Before (L92-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L92-L94)

```diff
-       e: () => CE,
-       i: () => LE,
-       m: () => IE
+       c: () => Qk
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L96-L102` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L26-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L26-L35) · [Before (L96-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L96-L102)

```diff
-     var uE = XE(5741),
-       OE = XE(10120),
-       pE = XE(10127),
-       lE = XE(5810),
-       UE = XE(803);
-     const DE = 100,
-       qE = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     const Qk = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L104-L117` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L37-L41) · [Before (L104-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L104-L117)

```diff
-     function CE(EE) {
-       var mE;
-       const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
-         uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
-       return uE ? {
-         forWarnings: uE,
-         errors: XE,
-         warnings: []
-       } : {
-         forWarnings: uE,
-         errors: EE.errors,
-         warnings: XE
-       }
-     }
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L119-L185` → after: `L43-L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L43-L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L43-L1864) · [Before (L119-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L119-L185)

```diff
-     function IE(EE, mE, XE) {
-       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, UE.w)();
-       return cE(EE, EE.WG(mE, (0, lE.shaderPackTextures)()), XE, uE)
-     }
-     async function cE(EE, mE, XE, OE) {
-       if (mE.errors.length > 0) return ME(EE, mE.errors, mE);
-       const pE = await
-       function(EE) {
-         return (0, UE.e)(EE, "validate the shader pack")
-       }(OE);
-       if (!pE) return null;
-       if (void 0 !== XE && (0, uE.t)(XE)) return ME(EE, [], mE);
-       const lE = await async function(EE) {
-         try {
-           return await EE.requestDevice()
-         } catch (mE) {
- ... (51 more removed lines; see GitHub link above)
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (1806 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L187` → after: `L1866-L4437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1866-L4437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L1866-L4437) · [Before (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L187)

```diff
-     function ME(EE, mE, XE) {
+ calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: Pos; forceFrac: number; }
+ /**
+  * Add a custom killfeed message to the killfeed
+  * @param killer - The entity ID or a custom name and colour for the killer
+  * @param victim - The entity ID or a custom name and colour for the victim
+  * @param withItem - The item used
+  */
+ addCustomKillfeedMessage(killer: { eId: EntityId } | { name: string; colour: string }, victim: { eId: EntityId } | { name: string; colour: string }, withItem: string): void
+ /**
+  * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
+  *
+  *
+  * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
+  * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
+  *
+  * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
+ ... (2556 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L189-L194` → after: `L4439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4439) · [Before (L189-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L189-L194)

```diff
-         headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
-         ok: 0 === mE.length,
-         errors: mE.slice(0, DE),
-         moreErrors: Math.max(0, mE.length - DE),
-         offInStrict: XE.offInStrict,
-         warnings: XE.warnings
+         notAfter: kk
```

#### 11. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L208-L211` → after: `L4444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4444) · [Before (L208-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L208-L211)

```diff
-       e: () => PE,
-       f: () => AE,
-       h: () => LE,
-       i: () => TE,
+       g: () => dk,
```

#### 12. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L213-L214` → after: `L4446-L4448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4446-L4448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4446-L4448) · [Before (L213-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L213-L214)

```diff
-       l: () => HE,
-       n: () => DE,
+       m: () => Qk,
+       o: () => hk,
+       q: () => ck,
```

#### 13. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L216-L218` → after: `L4450-L4451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4450-L4451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4450-L4451) · [Before (L216-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L216-L218)

```diff
-       u: () => bE,
-       w: () => pE,
-       z: () => UE
+       s: () => Zk,
+       t: () => jk
```

#### 14. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L220-L238` → after: `L4453-L4454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4453-L4454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4453-L4454) · [Before (L220-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L220-L238)

```diff
-     const uE = ["forest", "desert", "water", "night", "cave"];
-     const OE = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       pE = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     const hk = Qk("\\w$."),
+       ck = Qk("\\w.,");
```

#### 15. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L240-L241` → after: `L4456-L4457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4456-L4457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4456-L4457) · [Before (L240-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L240-L241)

```diff
-     function qE(EE, mE) {
-       return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
+     function xk(kk) {
+       return mk => Jk(mk, kk)
```

#### 16. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L248-L250` → after: `L4461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4461) · [Before (L248-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L248-L250)

```diff
-       const mE = EE,
-         XE = null === mE || void 0 === mE ? void 0 : mE.files;
-       return "number" === typeof(null === mE || void 0 === mE ? void 0 : mE.apiVersion) && "string" === typeof mE.name && (null === mE.author || "string" === typeof mE.author) && (void 0 === mE.keepCircleShadows || "boolean" === typeof mE.keepCircleShadows) && "object" === typeof … [truncated]
+       return mk => !kk.test(mk.input.slice(0, mk.index))
```

#### 17. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L254-L260` → after: `L4465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4465) · [Before (L254-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L254-L260)

```diff
-       return {
-         apiVersion: mE.apiVersion,
-         name: EE.name,
-         author: EE.ownerName,
-         description: EE.description || null,
-         keepCircleShadows: !0 === mE.keepCircleShadows
-       }
+       return kk.index > 0 && new RegExp(`[${mk}]`).test(kk.input[kk.index - 1])
```

#### 18. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L265-L266` → after: `L4468-L4499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4468-L4499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4468-L4499) · [Before (L265-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L265-L266)

```diff
-     function PE(EE) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(EE)}`
+     function dk(kk, mk, Gk) {
+       return function(kk) {
+         return void 0 !== kk && "function" !== typeof kk
+       }(Gk) ? function(kk, mk, Gk) {
+         const Qk = mk.flags.replace(/[gy]/g, ""),
+           hk = new RegExp(`[^${Gk}](?:${mk.source})`, `${Qk}g`),
+           ck = [],
+           xk = Gk => {
+             const Qk = Gk.index + Gk[0].length;
+             return ("" === Gk[0] ? Mk(kk, mk, Qk) : Qk) - 1
+           },
+           Hk = new RegExp(`(?:${mk.source})`, `${Qk}y`).exec(kk);
+         if (Hk) {
+           if (ck.push(Hk), !mk.global) return ck;
+           hk.lastIndex = xk(Hk)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L271-L273` → after: `L4502-L4506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4502-L4506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4502-L4506) · [Before (L271-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L271-L273)

```diff
-     function TE(EE) {
-       var mE;
-       return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
+     function Zk(kk, mk, Gk, Qk) {
+       let hk = "",
+         ck = 0;
+       for (const xk of dk(kk, mk, Gk)) hk += kk.slice(ck, xk.index) + Qk(xk), ck = xk.index + xk[0].length;
+       return hk + kk.slice(ck)
```

#### 20. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L276-L277` → after: `L4509-L4513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4509-L4513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4509-L4513) · [Before (L276-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L276-L277)

```diff
-     function yE(EE, mE) {
-       return `shaderPacks/${EE}/${mE}.json`
+     function jk(kk, mk, Gk) {
+       const Qk = [];
+       let hk = 0;
+       for (const ck of dk(kk, mk, Gk)) Qk.push(kk.slice(hk, ck.index)), hk = ck.index + ck[0].length;
+       return [...Qk, kk.slice(hk)]
```

#### 21. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L280-L281` → after: `L4516-L4518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4516-L4518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4516-L4518) · [Before (L280-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L280-L281)

```diff
-     function bE(EE, mE, XE, uE) {
-       return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
+     function Mk(kk, mk, Gk) {
+       var Qk;
+       return Gk + (mk.unicode && (null !== (Qk = kk.codePointAt(Gk)) && void 0 !== Qk ? Qk : 0) > 65535 ? 2 : 1)
```

#### 22. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L283-L285` → after: `L4520-L4524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4520-L4524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4520-L4524) · [Before (L283-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L283-L285)

```diff
- 
-     function HE(EE, mE, XE, uE) {
-       return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
+   },
+   54705: kk => {
+     function mk(kk) {
+       var mk = new Error("Cannot find module '" + kk + "'");
+       throw mk.code = "MODULE_NOT_FOUND", mk
```

#### 23. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L287` → after: `L4526-L4535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4526-L4535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4526-L4535) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/135.js#L287)

```diff
-   }
+     mk.keys = () => [], mk.resolve = mk, mk.id = 54705, kk.exports = mk
+   },
+   54657: () => {},
+   54697: () => {},
+   54681: () => {},
+   54713: () => {},
+   54694: () => {},
+   54688: () => {},
+   54676: () => {},
+   54699: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [136, 192];
+ export const ids = [136];
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L4)

```diff
-   43482: (EE, mE, XE) => {
+   10299: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L6-L9) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L6-L7)

```diff
-       b: () => LE,
-       installListedShaderPack: () => cE
+       d: () => Mk,
+       e: () => nk,
+       g: () => jk,
+       k: () => ek
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L9-L22` → after: `L11-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L11-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L11-L139) · [Before (L9-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L9-L22)

```diff
-     var uE = XE(7934),
-       OE = XE(5769),
-       pE = XE(1547),
-       lE = XE(10098),
-       UE = XE(5766),
-       DE = XE(5758),
-       qE = XE(5801),
-       CE = XE(10127),
-       IE = XE(10115);
-     async function cE(EE) {
-       const mE = await (0, lE.loadPageShaderPackCompiler)();
-       if (null === mE) return {
-         kind: "failed",
-         reason: "compiler"
+     var Qk = Gk(68),
+       hk = Gk(7872),
+       ck = Gk(1958),
+       xk = Gk(7863),
+       Hk = Gk(10306),
+       Jk = Gk(1355);
+     const dk = "shaderPackListingView",
+       Zk = "shaderPackListingFilterOpen";
+ 
+     function jk() {
+       var kk;
+       const [mk, Gk] = (0, Hk.c)(dk, hk.Q[0]);
+       return [null !== (kk = hk.Q.find((kk => kk === mk))) && void 0 !== kk ? kk : hk.Q[0], Gk]
+     }
+ 
+     function Mk() {
+ ... (113 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L24-L40` → after: `L141-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L141-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L141-L259) · [Before (L24-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L24-L40)

```diff
-       const XE = await LE(EE, mE);
-       return "failed" === XE.kind ? XE : await (0, CE.saveShaderPack)(XE.stored, mE) ? ((0, DE.i)(), (0, qE.noteShaderPackPresetV2Changed)(), XE) : {
-         kind: "failed",
-         reason: "save"
-       }
-     }
-     async function LE(EE, mE) {
-       const XE = await async function(EE) {
-         let {
-           packId: mE,
-           sourceHash: XE
-         } = EE;
-         try {
-           const EE = await fetch(`${pE.clientSideServerUrls.s3Url}/${(0,uE.N)(mE,XE)}`, {
-             headers: {
-               Accept: "application/json"
- ... (1 more removed lines; see GitHub link above)
+ 
+     function gk(kk, mk) {
+       return kk.withFeatures.includes(mk) ? "with" : kk.withoutFeatures.includes(mk) ? "without" : null
+     }
+ 
+     function lk(kk) {
+       return null === kk ? "with" : "with" === kk ? "without" : null
+     }
+ 
+     function pk(kk) {
+       return "with" === kk ? "only" : null === kk ? "include" : void 0
+     }
+ 
+     function qk(kk, mk) {
+       const Gk = gk(kk, mk),
+         Qk = kk => kk.filter((kk => kk !== mk));
+ ... (103 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L42-L82` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L261-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L261-L264) · [Before (L42-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L42-L82)

```diff
-           if (!EE.ok) return console.error(`Failed to download shader pack ${mE} (${EE.status})`), null;
-           const OE = await EE.json();
-           return "object" !== typeof OE || null === OE ? (console.error(`Shader pack ${mE}'s source isn't an object`), null) : OE
-         } catch (OE) {
-           return console.error(`Failed to download shader pack ${mE}`, OE), null
-         }
-       }(EE);
-       if (null === XE) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: lE,
-         keepCircleShadows: DE
-       } = XE;
-       if (!(0, UE.f)(lE)) return {
- ... (25 more removed lines; see GitHub link above)
+         ck.push({
+           tone: "info",
+           text: Hk,
+           detail: null
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L87` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L282) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L87)

```diff
-   53946: (EE, mE, XE) => {
+   10306: (kk, mk, Gk) => {
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L89` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L284) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L89)

```diff
-       followListingUpdates: () => ME
+       c: () => ck
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L91-L182` → after: `L286-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L286-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L286-L294) · [Before (L91-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L91-L182)

```diff
-     var uE = XE(170),
-       OE = XE(25),
-       pE = XE(2032),
-       lE = XE(1448),
-       UE = XE(10098),
-       DE = XE(5766),
-       qE = XE(5758),
-       CE = XE(43482),
-       IE = XE(10127),
-       cE = XE(5777);
-     const LE = ["apiVersion", "invalid", "errors"];
-     async function ME(EE, mE) {
-       const XE = await lE.userContextManager.getCurrentUserContext(),
-         ME = await pE.b.getShaderPackVersions(XE, [mE.packId]),
-         eE = function(EE, mE, XE) {
-           var uE;
- ... (76 more removed lines; see GitHub link above)
+     var Qk = Gk(68),
+       hk = Gk(39);
+ 
+     function ck(kk, mk) {
+       var Gk;
+       const [ck, xk] = (0, Qk.useState)(null !== (Gk = hk.j.getItem(kk)) && void 0 !== Gk ? Gk : mk);
+       return [ck, mk => {
+         hk.j.setItem(kk, mk), xk(mk)
+       }]
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L185` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L297) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L185)

```diff
-   10115: (EE, mE, XE) => {
+   7872: (kk, mk, Gk) => {
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L187-L295` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L299) · [Before (L187-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L187-L295)

```diff
-       e: () => CE,
-       i: () => LE,
-       m: () => IE
-     });
-     var uE = XE(5741),
-       OE = XE(10120),
-       pE = XE(10127),
-       lE = XE(5810),
-       UE = XE(803);
-     const DE = 100,
-       qE = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function CE(EE) {
-       var mE;
-       const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
-         uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
- ... (93 more removed lines; see GitHub link above)
+       A: () => hk,
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L298-L299` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L302-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L302-L303) · [Before (L298-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L298-L299)

```diff
-       J: () => CE,
-       N: () => yE,
+       K: () => Hk,
+       O: () => xk,
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L301-L302` → after: `L305-L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L305-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L305-L309) · [Before (L301-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L301-L302)

```diff
-       R: () => qE,
-       c: () => eE,
+       S: () => Mk,
+       T: () => Zk,
+       X: () => Ck,
+       Y: () => jk,
+       _: () => dk,
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L309` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L314) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L309)

```diff
-       n: () => DE,
+       o: () => qk,
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L311-L313` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L316-L317) · [Before (L311-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L311-L313)

```diff
-       u: () => bE,
-       w: () => pE,
-       z: () => UE
+       s: () => Pk,
+       w: () => Jk
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L361` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L365) · [Before (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L361)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(EE)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L372` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L376) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L372)

```diff
-       return `shaderPacks/${EE}/${mE}.json`
+       return `shaderPacks/${kk}/${mk}.json`
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L376` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L380) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L376)

```diff
-       return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
+       return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L380` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L384) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/136.js#L380)

```diff
-       return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
+       return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137];
+ export const ids = [137, 201];
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L11` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L4-L6) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L4-L11)

```diff
-   7944: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => ME,
-       d: () => cE,
-       h: () => qE,
-       l: () => LE,
-       o: () => CE,
-       s: () => IE
+   44565: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       ShaderPackCategory: () => jm
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L13-L16` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L8-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L8-L48) · [Before (L13-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L13-L16)

```diff
-     var uE = XE(86),
-       OE = XE(2032),
-       pE = XE(4778),
-       lE = XE(1441);
+     var Qk = Gk(68),
+       hk = Gk(1913),
+       ck = Gk(1424),
+       xk = Gk(110),
+       Hk = Gk(10349),
+       Jk = Gk(990),
+       dk = Gk(5865),
+       Zk = Gk(10383),
+       jk = Gk(10378),
+       Mk = Gk(10389),
+       nk = Gk(10381),
+       ek = Gk(5844),
+       Xk = Gk(5869),
+       Uk = Gk(7863),
+       gk = Gk(10393),
+       lk = Gk(10414),
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L18` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L50-L52) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L18)

```diff
-         kind: "loading"
+       none: {
+         title: "shaderPack:choiceNone",
+         subtitle: "shaderPack:noneSubtitle"
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L20-L26` → after: `L54-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L54-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L54-L68) · [Before (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L20-L26)

```diff
-       DE = "own";
-     const qE = new class {
-       constructor() {
-         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
-       }
-       getState() {
-         return this.states
+       low: {
+         title: "shaderPack:choiceLow",
+         subtitle: "shaderPack:lowSubtitle"
+       },
+       high: {
+         title: "shaderPack:choiceHigh",
+         subtitle: "shaderPack:highSubtitle"
+       },
+       ultra: {
+         title: "shaderPack:choiceUltra",
+         subtitle: "shaderPack:ultraSubtitle"
+       },
+       custom: {
+         title: "shaderPack:choiceCustom",
+         subtitle: "shaderPack:customSubtitle"
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L28-L30` → after: `L70-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L70-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L70-L98) · [Before (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L28-L30)

```diff
-       subscribe(EE) {
-         return this.listeners.add(EE), () => {
-           this.listeners.delete(EE)
+     };
+ 
+     function uk(kk) {
+       let {
+         value: mk,
+         onChange: Gk,
+         busy: Qk,
+         presetsDisabled: hk,
+         lowOffered: ck = !1,
+         onlyNone: xk,
+         ownPackName: Hk,
+         t: Jk
+       } = kk;
+       const dk = Pk.map((kk => {
+         const mk = Sk[kk];
+         return {
+ ... (13 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L33-L73` → after: `L139-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L139-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L139-L157) · [Before (L33-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L33-L73)

```diff
-       load(EE, mE, XE) {
-         EE !== this.userContext && (this.userContext = EE, this.states = new Map, this.fetching.clear(), this.generations.clear());
-         const uE = this.states.get(mE);
-         if (this.fetching.has(mE) || "loaded" === (null === uE || void 0 === uE ? void 0 : uE.kind) && !XE) return;
-         this.fetching.add(mE), "loaded" !== (null === uE || void 0 === uE ? void 0 : uE.kind) && this.set(mE, UE);
-         const pE = mE === DE ? {} : {
-             dbId: mE
-           },
-           lE = this.generations.get(mE),
-           qE = XE => {
-             var uE;
-             EE === this.userContext && (this.fetching.delete(mE), lE === this.generations.get(mE) && ("loaded" !== XE.kind && "loaded" === (null === (uE = this.states.get(mE)) || void 0 === uE ? void 0 : uE.kind) || this.set(mE, XE)))
-           };
-         OE.b.makeSocialApiRequest("/social/creator-monetisation/status", EE, pE, {
-           retries: 2
-         }).then((EE => {
- ... (25 more removed lines; see GitHub link above)
+     }
+ 
+     function Vk(kk) {
+       const mk = Wk(),
+         Gk = (0, wk.useNavigatePreserveSearch)(),
+         hk = (0, Qk.useRef)(!1);
+       return Qk => {
+         if ("newTab" !== kk) return "inPlace" === kk ? (mk(), void Gk(Qk)) : void(hk.current || (hk.current = !0, async function() {
+           const kk = "shaderPackListing:leaveGameToBrowse";
+           return Yk.gameBridge.latest("connectedGame").replay ? (0, Bk.b)(kk) : (0, Bk.f)(kk)
+         }().then((kk => {
+           kk && (mk({
+             returnPath: "/",
+             leavesGame: !0
+           }), Gk(Qk))
+         })).finally((() => {
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L75` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L159) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L75)

```diff
-     };
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L80-L81` → after: `L163-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L163-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L163-L304) · [Before (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L80-L81)

```diff
-         refresh: XE = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         to: mk,
+         className: Gk,
+         children: Qk
+       } = kk;
+       const hk = Nk(),
+         ck = Wk(),
+         xk = Vk(hk);
+       return "leaveGame" === hk ? (0, vk.jsx)("a", {
+         className: Gk,
+         role: "link",
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         onClick: () => {
+           xk(mk)
+         },
+         onKeyDown: kk => {
+ ... (126 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L83-L85` → after: `L306-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L306-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L306-L358) · [Before (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L83-L85)

```diff
-         userContext: OE,
-         isUserContextUpdating: CE
-       } = (0, lE.d)(), IE = null !== EE && void 0 !== EE ? EE : DE, cE = (0, pE.e)(qE);
+         name: dk,
+         author: Zk,
+         description: jk
+       } = mk.manifest;
+       return (0, vk.jsxs)("div", {
+         className: yk()("SettingBox ShaderPackSummary", {
+           KeptAside: Gk
+         }),
+         children: [(0, vk.jsxs)("div", {
+           className: "ShaderPackSummaryHeader",
+           children: [(0, vk.jsxs)("div", {
+             children: [(0, vk.jsx)("div", {
+               className: "ShaderPackName",
+               children: dk
+             }), Zk && (0, vk.jsx)("div", {
+               className: "ShaderPackAuthor",
+ ... (37 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L87-L88` → after: `L360-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L360-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L360-L364) · [Before (L87-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L87-L88)

```diff
-         CE || qE.load(OE, IE, XE)
-       }), [OE, CE, IE, XE]), null !== (mE = cE.get(IE)) && void 0 !== mE ? mE : UE
+         function mk() {
+           Gk(kk())
+         }
+         return mk(), (0, Xk.subscribeShaderPackPresetV2)(mk)
+       }), [kk]), mk
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L91-L93` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L367-L368) · [Before (L91-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L91-L93)

```diff
-     function IE(EE, mE) {
-       const XE = CE();
-       return mE || !EE ? mE : "loaded" === XE.kind ? null !== XE.status.tab : null
+     function Zm(kk) {
+       return null !== kk && void 0 === kk.preset ? kk : null
```

#### 13. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L95-L97` → after: `L370-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L370-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L370-L399) · [Before (L95-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L95-L97)

```diff
-     const cE = new class {
-       constructor() {
-         this.prefetched = null
+ 
+     function jm(kk) {
+       var mk;
+       let {
+         setApplySettingsCallback: Gk
+       } = kk;
+       const {
+         t: pk
+       } = (0, ck.F)(), qk = Vk(Nk()), [Ck, Rk] = (0, Qk.useState)(null), Pk = dm(Xk.shaderPackPresetV2ShowsLow) && null === Ck, Ik = dm(Xk.shaderPackPresetV2OffersLow), Sk = (0, Qk.useRef)(!1);
+       (0, Qk.useEffect)((() => {
+         Pk && (Sk.current = !0)
+       }), [Pk]);
+       const [ak, wk] = (0, Qk.useState)(null), [Ek, Yk] = (0, Qk.useState)(null), [Ok, Kk] = (0, Qk.useState)(null), [bk] = (0, Qk.useState)(Jk.m), [tk, Bk] = (0, Qk.useState)(!1), [Wk, Ak] = (0, Qk.useState)(!0), [yk, Fk] = (0, Qk.useState)(!1), fk = (0, cm.d)(), [rk, sk] = (0,  … [truncated]
+         loading: km,
+         error: mm,
+         setError: jm,
+ ... (14 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L99-L106` → after: `L401-L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L401-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L401-L445) · [Before (L99-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L99-L106)

```diff
-       prefetch(EE) {
-         const mE = {
-           userContext: EE,
-           response: this.fetch(EE)
-         };
-         this.prefetched = mE;
-         const XE = () => {
-           this.prefetched === mE && (this.prefetched = null)
+       async function em(kk, mk) {
+         Ak(!0), sk(kk), jm(null);
+         try {
+           await mk()
+         } catch (Gk) {
+           console.error("Failed to change the shader pack", Gk), jm(pk("shaderPack:unexpectedError"))
+         } finally {
+           Ak(!1), sk(null)
+         }
+       }(0, Qk.useEffect)((() => {
+         let kk = !1;
+         return async function() {
+           const mk = (0, xk.hasUsableWebGpuAdapter)(),
+             [Gk, Qk] = await Promise.all([(0, Mk.g)(), (0, Zk.loadOwnShaderPack)()]);
+           if (kk) return;
+           Rk(Gk), wk(Qk), Fk(!0), Ak(!1);
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L108-L123` → after: `L447-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L447-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L447-L569) · [Before (L108-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L108-L123)

```diff
-         return mE.response.then((EE => {
-           "ok" !== EE.outcome && XE()
-         }), XE), XE
-       }
-       load(EE) {
-         const mE = this.prefetched;
-         return this.prefetched = null, (null === mE || void 0 === mE ? void 0 : mE.userContext) === EE ? mE.response : this.fetch(EE)
-       }
-       fetch(EE) {
-         const mE = OE.b.makeSocialApiRequest("/social/creator-monetisation/agreement", EE, {}, {
-           retries: 2
-         });
-         return mE.catch((EE => {
-           console.error("Failed to load the creator agreement", EE)
-         })), mE
-       }
+       return (0, vk.jsxs)("div", {
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, vk.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: pk("shaderPack:intro")
+         }), (0, vk.jsx)(uk, {
+           value: Xm,
+           onChange: function(kk) {
+             const mk = Lk(Ck, Pk);
+             kk !== mk && ("custom" === kk && null === ak || (0, hm.reportAnalyticsClick)({
+               id: Jm[kk],
+               value: mk
+             }), "custom" !== kk ? function(kk) {
+               if ("low" === kk && Ik) return em("low", (async () => {
+                 if (!await (0, Zk.switchShaderPack)(null, Ek)) return void jm(pk("shaderPack:saveFailed"));
+                 (0, Xk.noteShaderPackPresetV2BackToArm)();
+ ... (107 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L126-L129` → after: `L572-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L572-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L572-L602) · [Before (L126-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L126-L129)

```diff
-     function LE(EE, mE) {
-       var XE;
-       return EE("creatorMonetise:creatorTitle", {
-         name: null !== (XE = mE.name) && void 0 !== XE ? XE : mE.dbId
+     function Hk(kk) {
+       let {
+         diagnostics: mk,
+         more: Gk = 0,
+         t: Qk
+       } = kk;
+       return (0, ck.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [mk.map(((kk, mk) => {
+           const Gk = (0, hk.e)(kk),
+             Hk = function(kk, mk) {
+               const Gk = (0, hk.c)(null !== kk && void 0 !== kk ? kk : []);
+               if (0 === Gk.length) return null;
+               return Gk.map((kk => kk.map((kk => mk(xk[kk]))).join(", "))).join("; ")
+             }(kk.variants, Qk);
+           return (0, ck.jsxs)("li", {
+ ... (15 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L132-L136` → after: `L605-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L605-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L605-L622) · [Before (L132-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L132-L136)

```diff
-     async function ME(EE, mE) {
-       return await OE.b.makeSocialApiRequest("/social/creator-monetisation/accept", EE, {
-         agreementVersion: mE
-       }, {
-         retries: 1
+ 
+     function Jk(kk) {
+       let {
+         className: mk,
+         label: Gk,
+         diagnostics: hk,
+         t: xk
+       } = kk;
+       return 0 === hk.length ? null : (0, ck.jsxs)(ck.Fragment, {
+         children: [(0, ck.jsxs)("div", {
+           className: mk,
+           children: [(0, ck.jsx)(Qk.c, {
+             name: "triangle-exclamation"
+           }), " ", xk(Gk)]
+         }), (0, ck.jsx)(Hk, {
+           diagnostics: hk,
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L140-L142` → after: `L626-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L626-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L626-L629) · [Before (L140-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L140-L142)

```diff
-   7942: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => hE
+   10337: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Xk,
+       c: () => Uk
```

#### 19. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L144-L158` → after: `L631-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L631-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L631-L642) · [Before (L144-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L144-L158)

```diff
-     var uE = XE(2059),
-       OE = XE(86),
-       pE = XE(1530),
-       lE = XE(1441),
-       UE = XE(1433),
-       DE = XE(2870),
-       qE = XE(2050),
-       CE = XE(2001),
-       IE = XE(1425),
-       cE = XE(1394),
-       LE = XE(1991),
-       ME = XE(5348),
-       eE = XE(2071),
-       AE = XE(1897),
-       PE = XE(1412);
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(7991),
+       Hk = Gk(1922),
+       Jk = Gk(1807),
+       dk = Gk(1424),
+       Zk = Gk(10343),
+       jk = Gk(6154),
+       Mk = Gk(8048),
+       nk = Gk(8064),
+       ek = Gk(1322);
```

#### 20. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L162-L167` → after: `L646-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L646-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L646-L649) · [Before (L162-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L162-L167)

```diff
-         tab: mE,
-         icon: XE,
-         active: uE,
-         rainbow: OE = !1,
-         className: pE,
-         children: lE
+         busy: mk,
+         disabled: Gk,
+         onFiles: Qk,
+         footer: hk
```

#### 21. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L169-L180` → after: `L651-L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L651-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L651-L749) · [Before (L169-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L169-L180)

```diff
-       const UE = (0, qE.useNavigatePreserveSearch)(),
-         DE = OE ? LE.M : LE.V;
-       return (0, PE.jsxs)(DE, {
-         className: pE,
-         active: uE,
-         href: eE.y[mE],
-         onClick: () => {
-           UE(eE.y[mE])
-         },
-         children: [(0, PE.jsx)(AE.d, {
-           name: XE
-         }), lE]
+       const {
+         t: Zk
+       } = (0, dk.F)(), {
+         getRootProps: jk,
+         getInputProps: Mk,
+         isDragActive: Xk,
+         open: Uk
+       } = (0, xk.d)({
+         onDrop: Qk,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: Gk
+       });
+       return (0, ek.jsxs)("div", {
+         ...jk({
+ ... (83 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L190-L191` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L755) · [Before (L190-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L190-L191)

```diff
-         active: XE,
-         isPortrait: uE
+         className: mk
```

#### 23. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L195-L211` → after: `L759-L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L759-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L759-L773) · [Before (L195-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L195-L211)

```diff
-       } = (0, pE.F)(), lE = (0, yE.o)(), UE = "loaded" === lE.kind ? lE.status : null, DE = null !== (mE = null === UE || void 0 === UE ? void 0 : UE.tab) && void 0 !== mE ? mE : null;
-       if (null === DE && !0 !== (null === UE || void 0 === UE ? void 0 : UE.viewerIsDeveloper)) return null;
-       const qE = "monetiseOnboarding" === DE;
-       return (0, PE.jsxs)(oE, {
-         tab: "monetise",
-         icon: "sparkle",
-         active: XE,
-         rainbow: qE,
-         className: TE()({
-           StudioMonetiseTab: qE
-         }),
-         children: [qE && (0, PE.jsx)("span", {
-           className: TE()("StudioMonetiseTabLabel", {
-             StudioMonetiseTabLabelShimmer: !XE
-           }),
-           children: OE("creatorMonetise:tab")
- ... (1 more removed lines; see GitHub link above)
+       } = (0, ck.F)(), Mk = Gk("shaderPackListing:bloxdhubHelp", {
+         site: Jk,
+         docs: dk
+       }).split(Zk);
+       return (0, Hk.jsx)("p", {
+         className: mk,
+         children: Mk.map(((kk, mk) => kk === Jk ? (0, Hk.jsx)(jk, {
+           href: hk.h,
+           text: hk.e
+         }, mk) : kk === dk ? (0, Hk.jsx)(jk, {
+           href: xk.d,
+           text: Gk("shaderPackListing:docsLinkText")
+         }, mk) : (0, Hk.jsx)(Qk.Fragment, {
+           children: kk
+         }, mk)))
```

#### 24. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L214-L226` → after: `L776-L827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L776-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L776-L827) · [Before (L214-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L214-L226)

```diff
-     const HE = [{
-       id: "myGames",
-       icon: "joystick",
-       title: "studio:myGames"
-     }, {
-       id: "leaderboard",
-       icon: "trophy",
-       title: "studio:leaderboard"
-     }, {
-       id: "docs",
-       icon: "file-lines",
-       title: "general:docs"
-     }];
+   },
+   7863: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       $: () => dk,
+       B: () => Xk,
+       D: () => lk,
+       E: () => vk,
+       G: () => jk,
+       K: () => uk,
+       O: () => Uk,
+       S: () => bk,
+       V: () => Ok,
+       W: () => xk,
+       _: () => Kk,
+       d: () => Jk,
+       db: () => Hk,
+ ... (36 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L230-L233` → after: `L948-L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L948-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L948-L1025) · [Before (L230-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L230-L233)

```diff
-         t: EE
-       } = (0, pE.F)(), mE = (0, qE.useNavigatePreserveSearch)(), XE = (0, uE.w)(), {
-         isUserContextUpdating: AE
-       } = (0, lE.d)(), JE = (0, DE.k)("studio"), TE = (0, UE.s)(), yE = (hE = XE.pathname).startsWith(eE.u) ? null : hE.startsWith(eE.y.docs) ? "docs" : hE.startsWith(eE.y.leaderboard) ? "leaderboard" : hE.startsWith(eE.y.monetise) ? "monetise" : "myGames";
+         pending: xk
+       } = kk;
+       if (null === kk.brokenError || xk && !xk.error || ck.push({
+           tone: "warning",
+           text: hk("shaderPackListing:ownerBroken"),
+           detail: kk.brokenError
+         }), null !== xk && void 0 !== xk && xk.error) ck.push({
+         tone: "warning",
+         text: hk(mk ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
+         detail: (0, Qk.o)(xk.error) ? null : xk.error
+       });
+       else if (xk) {
+         const kk = null === xk.renderNotBefore ? 0 : xk.renderNotBefore - Gk,
+           Qk = String(Math.ceil(kk / 6e4)),
+           Hk = hk(mk ? kk > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : kk > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
+             minutes: Qk
+ ... (62 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L235-L243` → after: `L1027-L1056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1027-L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L1027-L1056) · [Before (L235-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L235-L243)

```diff
-       const jE = function(EE) {
-         return EE.startsWith(eE.u) ? {
-           title: "studio:backToStudio",
-           icon: "arrow-left",
-           to: eE.y.myGames
-         } : {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
+       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
+         Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
+       return Qk ? {
+         forWarnings: Qk,
+         errors: Gk,
+         warnings: []
+       } : {
+         forWarnings: Qk,
+         errors: kk.errors,
+         warnings: Gk
+       }
+     }
+ 
+     function jk(kk, mk, Gk) {
+       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
+       return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
+ ... (14 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L245-L294` → after: `L1058-L1206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1058-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L1058-L1206) · [Before (L245-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/137.js#L245-L294)

```diff
-       }(XE.pathname);
-       return (0, OE.useEffect)((() => {
-         cE.f.close({
-           gameState: "studio"
-         })
-       }), []), (0, PE.jsxs)("div", {
-         className: "StudioLayout AnimFadeIn",
-         children: [JE && (0, PE.jsx)("aside", {
-           className: "StudioLayoutLeft",
-           children: (0, PE.jsx)(ME.d, {})
-         }), (0, PE.jsxs)("div", {
-           className: "StudioLayoutRight",
-           children: [(0, PE.jsxs)("div", {
-             className: "StudioTop",
-             children: [(0, PE.jsx)(IE.d, {
-               show: !0,
- ... (34 more removed lines; see GitHub link above)
+       }(ck);
+       if (!xk) return null;
+       let Jk = !1;
+       xk.lost.then((() => {
+         Jk = !0
+       }));
+       try {
+         const Gk = await Promise.all(mk.validationModules.map((mk => async function(kk, mk, Gk) {
+           mk.pushErrorScope("validation");
+           const Qk = mk.createShaderModule({
+               code: Gk.code
+             }),
+             hk = mk.popErrorScope(),
+             {
+               messages: ck
+             } = await Qk.getCompilationInfo(),
+ ... (133 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L4-L6)

```diff
-   9649: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => rE
+   43920: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => nk,
+       installListedShaderPack: () => Mk
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8-L30` → after: `L9-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L9-L55) · [Before (L8-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L8-L30)

```diff
-     XE(7955);
-     var uE = XE(86),
-       OE = XE(2059),
-       pE = XE(1530),
-       lE = XE(2001),
-       UE = XE(1441),
-       DE = XE(9657),
-       qE = XE(7944),
-       CE = XE(9664),
-       IE = (XE(9659), XE(9674)),
-       cE = XE(1897),
-       LE = XE(2050),
-       ME = XE(1607),
-       eE = XE(2071),
-       AE = XE(9678),
-       PE = XE(9668),
- ... (7 more removed lines; see GitHub link above)
+     var Qk = Gk(7872),
+       hk = Gk(8058),
+       ck = Gk(1439),
+       xk = Gk(10349),
+       Hk = Gk(8050),
+       Jk = Gk(5865),
+       dk = Gk(5869),
+       Zk = Gk(10383),
+       jk = Gk(10378);
+     async function Mk(kk) {
+       const mk = await (0, xk.loadPageShaderPackCompiler)();
+       if (null === mk) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Gk = await nk(kk, mk);
+ ... (31 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L32-L85` → after: `L57-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L57-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L57-L82) · [Before (L32-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L32-L85)

```diff
-       const {
-         t: XE
-       } = (0, pE.F)();
-       return (0, JE.jsxs)(ME.e, {
-         level: 2,
-         surface: "panel",
-         className: "StudioMonetiseSection StudioMonetiseNoGames",
-         children: [(0, JE.jsx)(cE.d, {
-           name: "gamepad"
-         }), (0, JE.jsx)("p", {
-           children: XE(mE ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
-         }), mE && (0, JE.jsxs)(LE.LinkPreserveSearch, {
-           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
-           to: eE.y.myGames,
-           children: [XE("creatorMonetise:noGamesLink"), (0, JE.jsx)(cE.d, {
-             name: "arrow-right"
- ... (38 more removed lines; see GitHub link above)
+       if (!(0, Hk.i)(xk)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const dk = (0, hk.v)(Gk.files);
+       if ("string" === typeof dk) return console.error(`A listed shader pack breaks the pack rules: ${dk}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const Mk = await (0, jk.i)(mk, dk);
+       if (!1 === (null === Mk || void 0 === Mk ? void 0 : Mk.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const nk = {
+         manifest: (0, Qk.r)(kk, {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L87-L185` → after: `L84-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L84-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L84-L179) · [Before (L87-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L87-L185)

```diff
-       })
-     }
- 
-     function HE(EE) {
-       let {
-         owner: mE,
-         justAccepted: XE,
-         state: uE
-       } = EE;
-       const {
-         t: OE
-       } = (0, pE.F)(), UE = null === mE, DE = "loaded" === uE.status ? uE.data : null, CE = null === DE ? 0 : (0, PE.d)(DE);
-       return (0, JE.jsxs)(JE.Fragment, {
-         children: [(0, JE.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, JE.jsx)("h1", {
- ... (83 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   54542: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       followListingUpdates: () => ek
+     });
+     var Qk = Gk(151),
+       hk = Gk(19),
+       ck = Gk(1958),
+       xk = Gk(1362),
+       Hk = Gk(10349),
+       Jk = Gk(8050),
+       dk = Gk(5865),
+       Zk = Gk(43920),
+       jk = Gk(10383),
+ ... (80 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L187-L618` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L181-L182) · [Before (L187-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L187-L618)

```diff
-       }), [DE, cE]);
-       return (0, JE.jsxs)(BE.i, {
-         close: mE,
-         className: "CreatorAgreementPopup",
-         title: "creatorMonetise:agreementTitle",
-         padStartsOn: "content",
-         confirm: {
-           text: bE ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
-           disabled: !bE || AE,
-           loading: AE,
-           onClick: () => {
-             "ok" === (null === CE || void 0 === CE ? void 0 : CE.outcome) && (PE(!0), TE(null), (0, qE.c)(DE, CE.agreement.version).then((EE => {
-               "accepted" === EE.outcome ? (XE(), mE()) : "refused" === EE.outcome ? (TE({
-                 kind: "refused",
-                 version: CE.agreement.version
-               }), PE(!1), hE()) : (TE({
- ... (416 more removed lines; see GitHub link above)
+       }(kk, mk, Xk, gk);
+       return void 0 === lk || (await (0, jk.replaceShaderPack)(kk, lk, gk) ? (null !== lk && lk.files === kk.files || (0, dk.d)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Mk.g)( … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L621` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L185) · [Before (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L621)

```diff
-   7944: (EE, mE, XE) => {
+   10378: (kk, mk, Gk) => {
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L624` → after: `L188-L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L188-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L188-L307) · [Before (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L624)

```diff
-       d: () => cE,
+       g: () => nk,
+       i: () => jk
+     });
+     var Qk = Gk(5878),
+       hk = Gk(10381),
+       ck = Gk(10383),
+       xk = Gk(10371),
+       Hk = Gk(787);
+     const Jk = 100,
+       dk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Zk(kk) {
+       var mk;
+       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
+         Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
+       return Qk ? {
+ ... (104 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L628` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L311-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L311-L313) · [Before (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L628)

```diff
-       s: () => IE
+       r: () => ek,
+       s: () => Pk,
+       w: () => Jk
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L630-L633` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L315) · [Before (L630-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L630-L633)

```diff
-     var uE = XE(86),
-       OE = XE(2032),
-       pE = XE(4778),
-       lE = XE(1441);
+     const Qk = ["forest", "desert", "water", "night", "cave"];
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L635` → after: `L317-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L317-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L317-L328) · [Before (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L635)

```diff
-         kind: "loading"
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L637-L692` → after: `L330-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L330-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L330-L364) · [Before (L637-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L637-L692)

```diff
-       DE = "own";
-     const qE = new class {
-       constructor() {
-         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
-       }
-       getState() {
-         return this.states
-       }
-       subscribe(EE) {
-         return this.listeners.add(EE), () => {
-           this.listeners.delete(EE)
-         }
-       }
-       load(EE, mE, XE) {
-         EE !== this.userContext && (this.userContext = EE, this.states = new Map, this.fetching.clear(), this.generations.clear());
-         const uE = this.states.get(mE);
- ... (40 more removed lines; see GitHub link above)
+       ck = ["popular", "updated", "newest"],
+       xk = 3,
+       Hk = 32,
+       Jk = 300;
+ 
+     function dk(kk, mk) {
+       return kk.slice(0, mk).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const Zk = 64,
+       jk = 512,
+       Mk = 18e5;
+ 
+     function nk(kk) {
+       const mk = kk,
+         Gk = null === mk || void 0 === mk ? void 0 : mk.files;
+       return "number" === typeof(null === mk || void 0 === mk ? void 0 : mk.apiVersion) && "string" === typeof mk.name && (null === mk.author || "string" === typeof mk.author) && (void 0 === mk.keepCircleShadows || "boolean" === typeof mk.keepCircleShadows) && "object" === typeof … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L696-L705` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L368) · [Before (L696-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L696-L705)

```diff
-       let {
-         refresh: XE = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: OE,
-         isUserContextUpdating: CE
-       } = (0, lE.d)(), IE = null !== EE && void 0 !== EE ? EE : DE, cE = (0, pE.e)(qE);
-       return (0, uE.useEffect)((() => {
-         CE || qE.load(OE, IE, XE)
-       }), [OE, CE, IE, XE]), null !== (mE = cE.get(IE)) && void 0 !== mE ? mE : UE
+       return kk === lk || null !== (mk = null === kk || void 0 === kk ? void 0 : kk.startsWith(pk)) && void 0 !== mk && mk
```

#### 13. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L709-L763` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L372-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L372-L373) · [Before (L709-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L709-L763)

```diff
-       const XE = CE();
-       return mE || !EE ? mE : "loaded" === XE.kind ? null !== XE.status.tab : null
-     }
-     const cE = new class {
-       constructor() {
-         this.prefetched = null
-       }
-       prefetch(EE) {
-         const mE = {
-           userContext: EE,
-           response: this.fetch(EE)
-         };
-         this.prefetched = mE;
-         const XE = () => {
-           this.prefetched === mE && (this.prefetched = null)
-         };
- ... (39 more removed lines; see GitHub link above)
+       return `shaderPacks/${kk}/${mk}.json`
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L766-L795` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L376) · [Before (L766-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L766-L795)

```diff
-       let {
-         keepOnReload: pE
-       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-       const [lE, UE] = (0, uE.useState)({
-         status: "loading"
-       });
-       (0, uE.useEffect)((() => {
-         if (!XE) return;
-         let mE = !1;
-         return UE((EE => "loaded" === EE.status && !0 === (null === pE || void 0 === pE ? void 0 : pE(EE.data)) ? EE : {
-           status: "loading"
-         })), EE().then((EE => {
-           mE || UE({
-             status: "loaded",
-             data: EE
-           })
- ... (14 more removed lines; see GitHub link above)
+       return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
```

#### 15. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L799-L842` → after: `L380-L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L380-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L380-L382) · [Before (L799-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/138.js#L799-L842)

```diff
-       return OE(EE, mE, XE, uE)[0]
-     }
- 
-     function lE() {
-       for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
-       return mE.some((EE => "error" === EE.status)) ? "error" : mE.some((EE => "loading" === EE.status)) ? "loading" : "ready"
-     }
-   },
-   8017: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => DE
-     });
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(7071),
- ... (28 more removed lines; see GitHub link above)
+       return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
+     }
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/139.js#L4)

```diff
-   7961: (EE, mE, XE) => {
+   54538: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/139.js#L6)

```diff
-       c: () => cE
+       startHarnessShaderPack: () => jk
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L8-L44` → after: `L8-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L8-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L8-L87) · [Before (L8-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/139.js#L8-L44)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(1897),
-       lE = XE(2001),
-       UE = XE(5207),
-       DE = XE(848),
-       qE = XE(5154),
-       CE = XE(6553),
-       IE = XE(1412);
- 
-     function cE(EE) {
-       let {
-         game: mE
-       } = EE;
-       const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         uE = (0, qE.e)(mE, XE),
- ... (21 more removed lines; see GitHub link above)
+     var Qk = Gk(7872),
+       hk = Gk(8058),
+       ck = Gk(5892),
+       xk = Gk(10349),
+       Hk = Gk(8050),
+       Jk = Gk(42072),
+       dk = Gk(10371),
+       Zk = Gk(10378);
+     async function jk(kk, mk) {
+       const {
+         stored: Gk,
+         info: jk
+       } = await async function(kk, mk) {
+         const Gk = await async function(kk) {
+           const mk = await fetch(kk);
+           if (!mk.ok) throw new Error(`Couldn't fetch the shader pack at ${kk}: HTTP ${mk.status}`);
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L47-L49` → after: `L90-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L90-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L90-L94) · [Before (L47-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/139.js#L47-L49)

```diff
-   7948: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => jE
+   10378: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Zk,
+       g: () => nk,
+       i: () => jk
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L51-L116` → after: `L96-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L96-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L96-L181) · [Before (L51-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/139.js#L51-L116)

```diff
-     XE(7955);
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(452),
-       UE = XE(1362),
-       DE = XE(441),
-       qE = XE(1530),
-       CE = XE(1441),
-       IE = XE(2032),
-       cE = XE(7961),
-       LE = XE(1991),
-       ME = XE(7970),
-       eE = XE(2001),
-       AE = XE(2050),
-       PE = XE(3063),
- ... (50 more removed lines; see GitHub link above)
+     var Qk = Gk(5878),
+       hk = Gk(10381),
+       ck = Gk(10383),
+       xk = Gk(10371),
+       Hk = Gk(787);
+     const Jk = 100,
+       dk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Zk(kk) {
+       var mk;
+       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
+         Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
+       return Qk ? {
+         forWarnings: Qk,
+         errors: Gk,
+         warnings: []
+ ... (70 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L118-L232` → after: `L183-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L183-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L183-L195) · [Before (L118-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/139.js#L118-L232)

```diff
-         })]
-       })
-     }
- 
-     function jE() {
-       const {
-         t: EE
-       } = (0, qE.F)(), mE = (0, AE.useNavigatePreserveSearch)(), {
-         userContext: XE,
-         isUserContextUpdating: OE
-       } = (0, CE.d)(), {
-         isCreating: JE,
-         create: TE
-       } = (0, PE.i)(), [jE, zE] = (0, uE.useState)(null), [QE, SE] = (0, uE.useState)(null), [iE, sE] = (0, uE.useState)(!1);
-       (0, uE.useEffect)((() => {
-         OE || (sE(!1), IE.b.getPublishedGamePreviews(XE, {
- ... (99 more removed lines; see GitHub link above)
+         };
+       return await (0, ck.replaceShaderPack)(kk, jk, mk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jk
+     }
+ 
+     function ek(kk, mk, Gk) {
+       return {
+         headerVersion: (0, ck.pageShaderPackValidationVersion)(kk),
+         ok: 0 === mk.length,
+         errors: mk.slice(0, Jk),
+         moreErrors: Math.max(0, mk.length - Jk),
+         offInStrict: Gk.offInStrict,
+         warnings: Gk.warnings
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L235` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L198) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/139.js#L235)

```diff
-   7977: (EE, mE, XE) => {
+   7872: (kk, mk, Gk) => {
```

#### 8. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L237-L238` → after: `L200-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L200-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L200-L218) · [Before (L237-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/139.js#L237-L238)

```diff
-       b: () => lE,
-       e: () => pE
+       A: () => hk,
+       E: () => Rk,
+       H: () => ck,
+       K: () => Hk,
+       O: () => xk,
+       Q: () => Qk,
+       S: () => Mk,
+       T: () => Zk,
+       X: () => Ck,
+       Y: () => jk,
+       _: () => dk,
+       e: () => Xk,
+       f: () => gk,
+       h: () => Uk,
+       l: () => nk,
+       o: () => qk,
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L240-L304` → after: `L220-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L220-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L220-L287) · [Before (L240-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/139.js#L240-L304)

```diff
-     var uE = XE(2071),
-       OE = XE(1412);
- 
-     function pE(EE) {
-       let {
-         thumbnail: mE,
-         name: XE
-       } = EE;
-       return (0, OE.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, OE.jsx)("div", {
-           className: "StudioTableThumbnail",
-           children: mE
-         }), (0, OE.jsx)("span", {
-           className: "StudioTableGameName",
-           children: XE
- ... (49 more removed lines; see GitHub link above)
+     const Qk = ["forest", "desert", "water", "night", "cave"];
+     const hk = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       ck = ["popular", "updated", "newest"],
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L4)

```diff
-   7961: (EE, mE, XE) => {
+   7884: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L6` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L6-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L6-L14) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L6)

```diff
-       c: () => cE
+       b: () => lk,
+       e: () => ek,
+       h: () => Xk,
+       j: () => Zk,
+       k: () => gk,
+       n: () => nk,
+       o: () => Uk,
+       r: () => jk,
+       v: () => Mk
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L8-L16` → after: `L16-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L16-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L16-L79) · [Before (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L8-L16)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(1897),
-       lE = XE(2001),
-       UE = XE(5207),
-       DE = XE(848),
-       qE = XE(5154),
-       CE = XE(6553),
-       IE = XE(1412);
+     var Qk = Gk(68),
+       hk = Gk(7888),
+       ck = Gk(1958),
+       xk = Gk(4786),
+       Hk = Gk(1355);
+     const Jk = {
+         kind: "loading"
+       },
+       dk = "own";
+     const Zk = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
+       }
+       getState() {
+         return this.states
+       }
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20-L43` → after: `L84-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L84-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L84-L162) · [Before (L20-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L20-L43)

```diff
-         game: mE
-       } = EE;
-       const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         uE = (0, qE.e)(mE, XE),
-         cE = (0, UE.g)(uE),
-         LE = void 0 !== cE.blurhash;
-       return (0, IE.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
-           loaderType: "Secondary"
-         }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
-           className: OE()("SchematicImage", CE.k, {
-             SchematicImageFadeIn: cE.fadeIn && !LE
-           }),
-           style: (0, CE.g)(cE),
-           children: (0, IE.jsx)(CE.d, {
- ... (8 more removed lines; see GitHub link above)
+         refresh: Gk = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: hk,
+         isUserContextUpdating: ck
+       } = (0, Hk.b)(), jk = null !== kk && void 0 !== kk ? kk : dk, Mk = (0, xk.e)(Zk);
+       return (0, Qk.useEffect)((() => {
+         ck || Zk.load(hk, jk, Gk)
+       }), [hk, ck, jk, Gk]), null !== (mk = Mk.get(jk)) && void 0 !== mk ? mk : Jk
+     }
+ 
+     function Mk(kk, mk) {
+       const Gk = jk();
+       return mk || !kk ? mk : "loaded" === Gk.kind ? null !== Gk.status.tab : null
+     }
+     const nk = hk.e ? {
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L47` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L166) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L47)

```diff
-   9645: (EE, mE, XE) => {
+   7879: (kk, mk, Gk) => {
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L51-L95` → after: `L170-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L170-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L170-L184) · [Before (L51-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L51-L95)

```diff
-     XE(7955);
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(452),
-       UE = XE(1362),
-       DE = XE(441),
-       qE = XE(1353),
-       CE = XE(1530),
-       IE = XE(2032),
-       cE = XE(6577),
-       LE = XE(1441),
-       ME = XE(7961),
-       eE = XE(4915),
-       AE = XE(1991),
-       PE = XE(7062),
- ... (29 more removed lines; see GitHub link above)
+     var Qk = Gk(1991),
+       hk = Gk(68),
+       ck = Gk(1424),
+       xk = Gk(1355),
+       Hk = Gk(1347),
+       Jk = Gk(2863),
+       dk = Gk(1976),
+       Zk = Gk(1922),
+       jk = Gk(1339),
+       Mk = Gk(1298),
+       nk = Gk(1913),
+       ek = Gk(5403),
+       Xk = Gk(2005),
+       Uk = Gk(1807),
+       gk = Gk(1322);
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L99` → after: `L188-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L188-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L188-L193) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L99)

```diff
-         position: mE
+         tab: mk,
+         icon: Gk,
+         active: Qk,
+         rainbow: hk = !1,
+         className: ck,
+         children: xk
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L101-L110` → after: `L195-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L195-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L195-L205) · [Before (L101-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L101-L110)

```diff
-       const XE = hE.c[mE];
-       return (0, zE.jsxs)("td", {
-         className: pE()("StudioLeaderboardPosition", {
-           StudioLeaderboardTopPosition: void 0 !== XE,
-           [`StudioLeaderboardTopPosition${mE}`]: void 0 !== XE
-         }),
-         children: [void 0 !== XE && (0, zE.jsx)("img", {
-           className: "StudioLeaderboardPositionItem",
-           src: XE,
-           alt: ""
+       const Hk = (0, dk.useNavigatePreserveSearch)(),
+         Jk = hk ? nk.P : nk.ab;
+       return (0, gk.jsxs)(Jk, {
+         className: ck,
+         active: Qk,
+         href: Xk.u[mk],
+         onClick: () => {
+           Hk(Xk.u[mk])
+         },
+         children: [(0, gk.jsx)(Uk.c, {
+           name: Gk
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L117` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L216-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L216-L217) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L117)

```diff
-         discoverability: mE
+         active: Gk,
+         isPortrait: Qk
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L120-L143` → after: `L220-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L220-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L220-L252) · [Before (L120-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L120-L143)

```diff
-         playsPerDay: XE,
-         avgPlaytimeMinutes: OE,
-         retention: pE
-       } = null === mE ? fE : (0, cE.h)(mE);
-       return (0, zE.jsxs)(uE.Fragment, {
-         children: [(0, zE.jsx)("td", {
-           children: null !== XE ? (0, cE.b)(XE) : "-"
-         }), (0, zE.jsx)("td", {
-           children: null !== OE ? (0, cE.e)(OE) : "-"
-         }), (0, zE.jsx)("td", {
-           children: null !== pE ? (0, cE.f)(pE) : "-"
-         })]
-       })
-     }
- 
-     function WE(EE) {
- ... (8 more removed lines; see GitHub link above)
+         t: hk
+       } = (0, ck.F)(), xk = (0, Ck.r)(), Hk = "loaded" === xk.kind ? xk.status : null, Jk = null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.tab) && void 0 !== mk ? mk : null;
+       if (null === Jk && !0 !== (null === Hk || void 0 === Hk ? void 0 : Hk.viewerIsDeveloper)) return null;
+       const dk = "monetiseOnboarding" === Jk;
+       return (0, gk.jsxs)(lk, {
+         tab: "monetise",
+         icon: "sparkle",
+         active: Gk,
+         rainbow: dk,
+         className: qk()({
+           StudioMonetiseTab: dk
+         }),
+         children: [dk && (0, gk.jsx)("span", {
+           className: qk()("StudioMonetiseTabLabel", {
+             StudioMonetiseTabLabelShimmer: !Gk
+           }),
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L149-L150` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L257) · [Before (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L149-L150)

```diff
-       } = (0, CE.F)(), OE = (0, TE.useNavigatePreserveSearch)(), {
-         userContext: pE,
+       } = (0, ck.F)(), mk = (0, dk.useNavigatePreserveSearch)(), Gk = (0, Qk.n)(), {
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L152` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L259) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L152)

```diff
-       } = (0, LE.d)(), fE = (0, bE.r)(), [xE, NE] = (0, yE.l)(), FE = (wE = xE.get(iE), QE.some((EE => EE.scope === wE)) ? wE : RE);
+       } = (0, xk.b)(), pk = (0, Jk.g)("studio"), qk = (0, Hk.t)(), Ck = (Lk = Gk.pathname).startsWith(Xk.q) ? null : Lk.startsWith(Xk.u.docs) ? "docs" : Lk.startsWith(Xk.u.leaderboard) ? "leaderboard" : Lk.startsWith(Xk.u.monetise) ? "monetise" : "myGames";
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L155-L258` → after: `L262-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L262-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L262-L280) · [Before (L155-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L155-L258)

```diff
-           return lE.kb.includes(EE) ? EE : null
-         }(xE.get(sE)),
-         vE = (0, yE.e)(xE.get(yE.b)),
-         [nE, VE] = (0, uE.useState)(null),
-         [YE, kE] = (0, uE.useState)(!1);
- 
-       function rE(EE) {
-         NE((mE => {
-           (0, yE.f)(mE, iE, EE.scope === RE ? null : EE.scope), (0, yE.f)(mE, sE, EE.category), (0, yE.i)(mE, EE.page)
-         }))
-       }
-       const ZE = !hE && pE.playerHasRank("developer"),
-         dE = ZE && "allGames" === FE,
-         aE = ZE && "dormantGames" === FE;
-       (0, uE.useEffect)((() => {
-         if (hE) return;
- ... (88 more removed lines; see GitHub link above)
+         return kk.startsWith(Xk.q) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: Xk.u.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+         }
+       }(Gk.pathname);
+       return (0, hk.useEffect)((() => {
+         Mk.f.close({
+           gameState: "studio"
+         })
+       }), []), (0, gk.jsxs)("div", {
+         className: "StudioLayout AnimFadeIn",
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L260-L268` → after: `L282-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L282-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L282-L317) · [Before (L260-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L260-L268)

```diff
-           className: "StudioLeaderboardBanner",
-           children: [!aE && (0, zE.jsx)("div", {
-             children: XE("studio:leaderboardBanner")
-           }), aE && (0, zE.jsx)("div", {
-             children: XE("studio:leaderboardDormantBanner")
-           }), (0, zE.jsx)("div", {
-             children: XE("studio:leaderboardMetricsBanner", {
-               days: BE
-             })
+           className: "StudioLayoutRight",
+           children: [(0, gk.jsxs)("div", {
+             className: "StudioTop",
+             children: [(0, gk.jsx)(jk.e, {
+               show: !0,
+               socialBarIsDocked: pk
+             }), (0, gk.jsxs)("nav", {
+               className: "StudioNav",
+               children: [(0, gk.jsx)(nk.b, {
+                 icon: ik.icon,
+                 onClick: () => {
+                   mk(ik.to)
+                 },
+                 children: kk(ik.title)
+               }), (0, gk.jsxs)("div", {
+                 className: "StudioNavTabs",
+ ... (20 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L398-L444` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L323) · [Before (L398-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L398-L444)

```diff
-   7977: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => lE,
-       e: () => pE
-     });
-     var uE = XE(2071),
-       OE = XE(1412);
- 
-     function pE(EE) {
-       let {
-         thumbnail: mE,
-         name: XE
-       } = EE;
-       return (0, OE.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, OE.jsx)("div", {
- ... (31 more removed lines; see GitHub link above)
+   7888: (kk, mk, Gk) => {
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L448-L485` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L327) · [Before (L448-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/140.js#L448-L485)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(1412);
- 
-     function UE(EE) {
-       let {
-         columns: mE,
-         rows: XE,
-         getRowKey: OE,
-         renderRow: UE,
-         className: DE
-       } = EE;
-       return (0, lE.jsxs)("table", {
-         className: pE()("Table", DE),
-         children: [(0, lE.jsx)("thead", {
- ... (22 more removed lines; see GitHub link above)
+     const Qk = !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L541` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L4-L541)

```diff
-   8052: (EE, mE, XE) => {
-     var uE = XE(8061);
- 
-     function OE() {}
- 
-     function pE() {}
-     pE.resetWarningCache = OE, EE.exports = function() {
-       function EE(EE, mE, XE, OE, pE, lE) {
-         if (lE !== uE) {
-           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw UE.name = "Invariant Violation", UE
-         }
-       }
- 
-       function mE() {
-         return EE
- ... (522 more removed lines; see GitHub link above)
+   7909: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L574-L690` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L8) · [Before (L574-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L574-L690)

```diff
-     var uE = XE(86),
-       OE = XE(1850),
-       pE = XE(1530),
-       lE = XE(2001),
-       UE = XE(6525),
-       DE = XE(7992),
-       qE = XE(1607),
-       CE = XE(1640),
-       IE = XE(1412);
- 
-     function cE(EE) {
-       let {
-         loading: mE,
-         schematics: XE,
-         onSchematicPicked: uE,
-         selectedSchematicIdList: OE = [],
- ... (101 more removed lines; see GitHub link above)
+     var Qk = Gk(1291),
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L692-L698` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L10-L16) · [Before (L692-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L692-L698)

```diff
-       pE = XE(1897),
-       lE = XE(2001),
-       UE = XE(5207),
-       DE = XE(848),
-       qE = XE(5154),
-       CE = XE(6553),
-       IE = XE(1412);
+       ck = Gk(1807),
+       xk = Gk(1922),
+       Hk = Gk(5240),
+       Jk = Gk(822),
+       dk = Gk(5189),
+       Zk = Gk(6507),
+       jk = Gk(1322);
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L705-L706` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L23-L24) · [Before (L705-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L705-L706)

```diff
-         uE = (0, qE.e)(mE, XE),
-         cE = (0, UE.g)(uE),
+         Qk = (0, dk.c)(mk, Gk),
+         Mk = (0, Hk.e)(Qk),
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L713` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L31) · [Before (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L713)

```diff
-           className: OE()("SchematicImage", CE.k, {
+           className: hk()("SchematicImage", Zk.f, {
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L716-L717` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L34-L35) · [Before (L716-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L716-L717)

```diff
-           style: (0, CE.g)(cE),
-           children: (0, IE.jsx)(CE.d, {
+           style: (0, Zk.d)(Mk),
+           children: (0, jk.jsx)(Zk.b, {
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L722` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L40) · [Before (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L722)

```diff
-           children: (0, IE.jsx)(pE.d, {
+           children: (0, jk.jsx)(ck.c, {
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L729-L731` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L47-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L47-L49) · [Before (L729-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L729-L731)

```diff
-   8082: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => AE
+   7895: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => ik
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L733-L734` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L51-L53) · [Before (L733-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L733-L734)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
+     Gk(7901);
+     var Qk = Gk(68),
+       hk = Gk(1291),
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L736-L745` → after: `L55-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L55-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L55-L72) · [Before (L736-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L736-L745)

```diff
-       lE = XE(8038),
-       UE = XE(2001),
-       DE = XE(1530),
-       qE = XE(6188),
-       CE = XE(6346),
-       IE = XE(1897),
-       cE = XE(6197),
-       LE = XE(8089),
-       ME = XE(8091),
-       eE = XE(1412);
+       xk = Gk(439),
+       Hk = Gk(1266),
+       Jk = Gk(434),
+       dk = Gk(1424),
+       Zk = Gk(1355),
+       jk = Gk(1958),
+       Mk = Gk(7909),
+       nk = Gk(1913),
+       ek = Gk(7918),
+       Xk = Gk(1922),
+       Uk = Gk(1976),
+       gk = Gk(3064),
+       lk = Gk(1807),
+       pk = Gk(1263),
+       qk = Gk(4475),
+       Ck = Gk(7921),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L747-L754` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L74) · [Before (L747-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L747-L754)

```diff
-     function AE(EE) {
-       let {
-         folderName: mE,
-         onTexturePackUpdated: OE,
-         disabled: AE = !1,
-         maxFileSizeMb: PE,
-         packOwner: oE
-       } = EE;
+     function Lk() {
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L757-L768` → after: `L77-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L77-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L77-L116) · [Before (L757-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L757-L768)

```diff
-       } = (0, DE.F)(), [TE, yE] = (0, uE.useState)(!1), [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(null), zE = (0, uE.useRef)(null);
-       async function QE(EE) {
-         yE(!0);
-         try {
-           const mE = await (0, qE.m)(EE);
-           if ("customGame" === oE && (0, CE.i)(mE)) return void HE(JE(CE.b));
-           if (void 0 !== PE) {
-             const EE = JSON.stringify(mE).length / 1048576;
-             if (EE > PE) return void HE(JE("customTexturePack:packTooBig", {
-               size: EE.toFixed(1),
-               max: PE
-             }))
+       } = (0, dk.F)(), mk = (0, Uk.useNavigatePreserveSearch)(), Gk = (0, qk.q)(), hk = (0, Qk.useMemo)((() => [...pk.d].sort(((mk, Qk) => {
+         var hk, ck;
+         const xk = (null !== (hk = (0, qk.c)(Qk, Gk)) && void 0 !== hk ? hk : 0) - (null !== (ck = (0, qk.c)(mk, Gk)) && void 0 !== ck ? ck : 0);
+         return 0 !== xk ? xk : (0, Rk.n)(mk, kk).localeCompare((0, Rk.n)(Qk, kk))
+       }))), [Gk, kk]);
+       return (0, Pk.jsxs)(Pk.Fragment, {
+         children: [(0, Pk.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, Pk.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: kk("studio:firstPartyGames")
+           })
+         }), (0, Pk.jsx)(ek.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L770-L795` → after: `L118-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L118-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L118-L122) · [Before (L770-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L770-L795)

```diff
-           HE(null), jE(null), OE(mE), zE.current = mE,
-             function(EE, mE) {
-               const uE = EE.modelOverrides;
-               uE && XE.e(292).then((() => XE(39104))).then((XE => {
-                 let {
-                   packDisplayName: OE,
-                   refusedPackModels: pE,
-                   packModelSummary: lE
-                 } = XE;
-                 const UE = OE(EE.metaData);
-                 mE(lE(UE, pE(UE, uE, !1)))
-               })).catch((EE => {
-                 console.error("Checking the texture pack's models failed:", EE)
-               }))
-             }(mE, (EE => {
-               zE.current === mE && jE(EE)
- ... (10 more removed lines; see GitHub link above)
+         })]
+       })
+     }
+ 
+     function ik() {
```

#### 14. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L797-L807` → after: `L124-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L124-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L124-L159) · [Before (L797-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L797-L807)

```diff
-         getRootProps: SE,
-         getInputProps: iE,
-         isDragActive: sE,
-         open: RE
-       } = (0, lE.d)({
-         onDrop: QE,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: AE
-       });
+         t: kk
+       } = (0, dk.F)(), mk = (0, Uk.useNavigatePreserveSearch)(), {
+         userContext: Gk,
+         isUserContextUpdating: hk
+       } = (0, Zk.b)(), {
+         isCreating: pk,
+         create: qk
+       } = (0, gk.i)(), [ik, Ik] = (0, Qk.useState)(null), [Tk, vk] = (0, Qk.useState)(null), [Sk, uk] = (0, Qk.useState)(!1);
+       (0, Qk.useEffect)((() => {
+         hk || (uk(!1), jk.b.getPublishedGamePreviews(Gk, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+ ... (20 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L809` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L161) · [Before (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L809)

```diff
-         className: "CustomTexturePackContainer",
+         className: "StudioPage StudioGameList",
```

#### 16. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L811-L816` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L163-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L163-L172) · [Before (L811-L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L811-L816)

```diff
-           className: "CustomTextureWarning",
-           children: [JE("settingsMenu:customTextureWarning"), ".", (0, eE.jsx)("br", {}), JE("settingsMenu:viewDocumentation"), ":", " ", (0, eE.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
+           className: "StudioPageHeader",
+           children: [(0, Pk.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: kk("studio:myGames")
+           }), (0, Pk.jsxs)(nk.k, {
+             onClick: qk,
+             loading: pk,
+             children: [(0, Pk.jsx)(lk.c, {
+               name: "plus"
+             }), " ", kk("homePage:createCustomGame")]
```

#### 17. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L822-L833` → after: `L175-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L175-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L175-L228) · [Before (L822-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L822-L833)

```diff
-           className: "CustomTextureError",
-           children: hE
-         }), (0, eE.jsxs)("div", {
-           ...SE({
-             className: pE()("CustomTextureFolderUpload", {
-               ActiveDrag: sE,
-               Disabled: AE
-             })
-           }),
-           children: [(0, eE.jsx)("input", {
-             ...iE({
-               webkitdirectory: "true"
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, Pk.jsx)(Xk.b, {})
+         }), Sk && (0, Pk.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: kk("studio:failedToLoadGames")
+         }), wk && (0, Pk.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: kk("studio:noGamesYet")
+         }), !ak && !Sk && !wk && (0, Pk.jsx)(ek.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: kk("general:game")
+           }, {
+             key: "status",
+             header: kk("general:status")
+ ... (38 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L835-L865` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L230-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L230-L231) · [Before (L835-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/141.js#L835-L865)

```diff
-           }), TE && (0, eE.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, eE.jsx)(UE.b, {})
-           }), !TE && !sE && mE && (0, eE.jsxs)(eE.Fragment, {
-             children: [(0, eE.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
-               children: (0, eE.jsx)(IE.d, {
-                 name: "folder-image"
-               })
-             }), (0, eE.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions Active",
-               children: mE
-             })]
-           }), !TE && (sE || !mE) && (0, eE.jsxs)(eE.Fragment, {
-             children: [(0, eE.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon",
- ... (15 more removed lines; see GitHub link above)
+           }
+         }), Ek && (0, Pk.jsx)(Lk, {})]
```
