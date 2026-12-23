# Changed — Bundle Modifications Report (Part 020 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `20 / 199` (**336** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 32. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L809-L827` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L534-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L534-L535) · [Before (L809-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L809-L827)

```diff
-         }
-         var HI, vI, cI;
-         (this.band++, 4 === this.band) && (this.lights.finish(II), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, oI), this.next = this.live, this.live = AI, this.nearCount = Math.min(this.nearSeen, oI), this.nearNext = this.nearLive, this.nearLive = XI, this.dri … [truncated]
-       }
-       emit(II, LI, eI) {
-         const AI = this.count;
-         if (0 === AI) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
-         var XI;
-         (this.emberBudget = BL(this.emberBudget, AI, 3, 4, LI), this.popBudget = BL(this.popBudget, this.nearCount, 14, .5, LI), this.smokeBudget = BL(this.smokeBudget, AI, 6, .6, LI), eI && this.emberBudget >= 1 && this.pickCell(II, this.live, AI, 0) && this.embers.emit(II, this … [truncated]
-       }
-       pickCell(II, LI, eI, AI) {
-         const XI = Math.floor(Math.random() * eI),
-           aI = LI.xs[XI],
-           KI = LI.ys[XI],
-           SI = LI.zs[XI];
-         if (II.getBlockId(aI, KI, SI) !== LI.blockIds[XI] || 0 !== II.getBlockId(aI, KI + 1, SI)) return !1;
- ... (3 more removed lines; see GitHub link above)
+         } : null
+       }(VV))
```

#### 33. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L830-L831` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L538-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L538-L539) · [Before (L830-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L830-L831)

```diff
-     function BL(II, LI, eI, AI, XI) {
-       return Math.min(II + Math.min(LI / eI, AI) * XI, 2)
+     function MV() {
+       return fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM)
```

#### 34. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L834-L845` → after: `L542-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L542-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L542-L556) · [Before (L834-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L834-L845)

```diff
-     function hL(II, LI) {
-       let eI;
-       const XI = new JL(II, new YI(II, LI));
-       return {
-         onCreate(II) {
-           eI = II, (0, AI.d)() && XI.drawNoParticles()
-         },
-         onAfterRender(II) {
-           XI.onAfterRender(eI, II)
-         },
-         onClose() {
-           XI.dispose(eI)
+     function LV(VV) {
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV();
+       if (null === GV) return VV;
+       const FV = new URL(VV, window.location.origin);
+       return FV.searchParams.set(fV.MATCH_REPLAY_PARAM, GV), FV.pathname + FV.search + FV.hash
+     }
+     async function jV(VV) {
+       (0, yV.g)(yV.b.matchDownloading);
+       try {
+         return {
+           bytes: await lV.e.getMatchReplay(await KV.userContextManager.getCurrentUserContext(), VV),
+           source: {
+             fileName: VV.slice(VV.lastIndexOf("/") + 1),
+             matchKey: VV
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L850` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L568) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L850)

```diff
-   65343: (II, LI, eI) => {
+   10210: (VV, GV, FV) => {
```

#### 36. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L852` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L570) · [Before (L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L852)

```diff
-       d: () => AI,
+       b: () => fV,
```

#### 37. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L856` → after: `L575-L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L575-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L575-L687) · [Before (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L856)

```diff
-     const AI = 1 / .6;
+     var kV = FV(27);
+     const iV = 1500,
+       lV = 1e3,
+       fV = {
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
+         },
+ ... (97 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L858-L863` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L689-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L689-L690) · [Before (L858-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L858-L863)

```diff
-     function XI(II, LI, eI) {
-       return {
-         at: II,
-         colours: [LI, eI],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
-       }
+     function yV(VV) {
+       return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
```

#### 39. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L870-L949` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L694) · [Before (L870-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L870-L949)

```diff
-       const [
-         [LI, eI, AI],
-         [XI, aI, KI]
-       ] = II.colours, [SI, fI] = "number" === typeof II.alpha ? [II.alpha, II.alpha] : II.alpha, GI = {
-         minColor: [LI, eI, AI, SI],
-         maxColor: [XI, aI, KI, fI]
-       }, uI = [{
-         timeFraction: 0,
-         ...GI
-       }];
-       return II.hold && uI.push({
-         timeFraction: II.hold,
-         ...GI
-       }), uI.push({
-         timeFraction: 1,
-         minColor: [LI, eI, AI, 0],
- ... (64 more removed lines; see GitHub link above)
+       kV.i.wX("hideBottomMessage", VV.text)
```

#### 40. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L960-L962` → after: `L697-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L697-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L697-L704) · [Before (L960-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L960-L962)

```diff
-     function KI() {
-       return "undefined" !== typeof window && (II = (0, XI.isMobile)(), LI = (0, AI.e)(), II && null !== LI && aI.has(LI));
-       var II, LI
+     function dV(VV) {
+       var GV;
+       const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
+       kV.i.wX("showBottomMessage", {
+         message: VV.text,
+         timeoutLength: FV,
+         type: VV.type
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L965-L980` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L707) · [Before (L965-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L965-L980)

```diff
-   65362: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => fI,
-       c: () => SI
-     });
-     var AI = eI(9539),
-       XI = eI(9585),
-       aI = eI(9593);
-     const KI = XI.j.map((II => {
-       let {
-         dx: LI,
-         dz: eI
-       } = II;
-       return [LI, 0, eI]
-     }));
- 
+   7907: (VV, GV, FV) => {
```

#### 42. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L982-L983` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L709) · [Before (L982-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L982-L983)

```diff
-       const LI = AI.j[II];
-       return !!LI && II !== AI.e && !LI.model && !LI.HT && !1 !== LI.solid && !LI.Ix
+       return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 43. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L985-L1009` → after: `L711-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L711-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L711-L713) · [Before (L985-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L985-L1009)

```diff
-     class fI {
-       constructor(II) {
-         this.model = II, this.reshapeOffsets = [...KI, [0, -1, 0]]
-       }
-       handles(II) {
-         const LI = AI.j[II];
-         return (null === LI || void 0 === LI ? void 0 : LI.model) === this.model && void 0 !== LI.attachedTop
-       }
-       affects(II) {
-         return this.handles(II) || SI(II) || (0, aI.n)(AI.j[II])
-       }
-       shape(II, LI, eI, KI, fI) {
-         let GI = this.handles(II(LI, eI + 1, KI)) ? XI.d : 0;
-         return XI.j.forEach(((fI, uI) => {
-           let {
-             dx: yI,
- ... (9 more removed lines; see GitHub link above)
+ 
+     function iV(VV) {
+       return [parseInt(VV.slice(1, 3), 16), parseInt(VV.slice(3, 5), 16), parseInt(VV.slice(5, 7), 16)]
```

#### 44. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1012` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L720) · [Before (L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L1012)

```diff
-   7730: (II, LI, eI) => {
+   10212: (VV, GV, FV) => {
```

#### 45. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1015-L1018` → after: `L723-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L723-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L723-L725) · [Before (L1015-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L1015-L1018)

```diff
-       h: () => AI,
-       j: () => aI,
-       n: () => fI,
-       o: () => KI
+       e: () => fV,
+       g: () => iV,
+       i: () => MV
```

#### 46. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1020-L1159` → after: `L727-L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L727-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L727-L729) · [Before (L1020-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L1020-L1159)

```diff
-     const AI = ["sine", "triangle", "square", "sawtooth"],
-       XI = 55,
-       aI = {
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
- ... (124 more removed lines; see GitHub link above)
+     const kV = {
+       reason: "matchNotKept"
+     };
```

#### 47. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1162` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L732) · [Before (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L1162)

```diff
-       return "string" !== typeof II ? II : Object.hasOwn(aI, II) ? aI[II] : null
+       return "object" === typeof VV && null !== VV && VV.reason === kV.reason
```

#### 48. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1165-L1166` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L739-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L739-L740) · [Before (L1165-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L1165-L1166)

```diff
-     function SI(II, LI, eI) {
-       return Math.min(eI, Math.max(LI, II))
+     function IV(VV) {
+       return "string" === typeof VV && yV.test(VV)
```

#### 49. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1170-L1191` → after: `L747-L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L747-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L747-L749) · [Before (L1170-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L1170-L1191)

```diff
-       const LI = SI(II.durationMs, 10, 500),
-         eI = SI(II.attackMs, 0, LI),
-         {
-           intonation: XI
-         } = II;
-       return {
-         waveform: AI.includes(II.waveform) ? II.waveform : "sine",
-         pitchHz: SI(II.pitchHz, 20, 4e3),
-         glideSemitones: SI(II.glideSemitones, -24, 24),
-         durationMs: LI,
-         attackMs: eI,
-         releaseMs: SI(II.releaseMs, 0, LI - eI),
-         lowpassHz: null === II.lowpassHz ? null : SI(II.lowpassHz, 20, 2e4),
-         volume: SI(II.volume, 0, 2),
-         intonation: {
-           variationSemitones: SI(XI.variationSemitones, 0, 6),
- ... (6 more removed lines; see GitHub link above)
+       return IV(VV) || function(VV) {
+         return "string" === typeof VV && XV.test(VV)
+       }(VV)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L4-L7) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L4-L13)

```diff
-   7735: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       Howl: () => XI.Howl,
-       Howler: () => XI.Howler,
-       howlerOutput: () => fI,
-       howlerResumed: () => wI,
-       musicOutput: () => zI,
-       readyAudioContext: () => UI,
-       resumeHowler: () => CI,
-       whenAudioOutput: () => JI
+   7931: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => UV,
+       e: () => CV
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L15-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L9-L28) · [Before (L15-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L15-L19)

```diff
-     var AI, XI = eI(7740),
-       aI = eI(1119),
-       KI = eI(7046);
-     const SI = XI.Howler,
-       fI = SI;
+     var kV = FV(7934),
+       iV = FV(481);
+     const lV = 120,
+       fV = 260,
+       KV = 1.15,
+       yV = 1.2,
+       IV = 2,
+       dV = 1.08,
+       XV = .8,
+       MV = .95,
+       LV = 8,
+       jV = "[\"')\\]\u300d\u300f\uff09]*",
+       RV = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${jV}$`),
+       eV = new RegExp(`[?\uff1f]${jV}$`),
+       gV = new RegExp(`[!\uff01]${jV}$`),
+       YV = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L21-L29` → after: `L30-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L30-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L30-L207) · [Before (L21-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L21-L29)

```diff
-     function GI() {
-       var II, LI;
-       if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
-       const eI = navigator.audioSession;
-       let AI;
-       "auto" === (null === eI || void 0 === eI ? void 0 : eI.type) && (eI.type = "ambient");
-       try {
-         AI = new AudioContext({
-           sampleRate: 44100
+     function qV(VV) {
+       let GV = 2166136261;
+       for (let FV = 0; FV < VV.length; FV++) GV ^= VV.charCodeAt(FV), GV = Math.imul(GV, 16777619);
+       return (GV >>> 0) / 4294967295 * 2 - 1
+     }
+ 
+     function AV(VV) {
+       var GV;
+       if (oV.test(VV)) return 1;
+       const FV = VV.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         kV = FV.replace(/[^0-9]/g, "");
+       if (kV.length > 0 && !/\p{L}/u.test(FV)) return Math.min(kV.length, 4);
+       const iV = null !== (GV = FV.match(tV)) && void 0 !== GV ? GV : [];
+       if (0 === iV.length) {
+         var lV, fV;
+         const VV = null !== (lV = null === (fV = FV.match(/\p{L}/gu)) || void 0 === fV ? void 0 : fV.length) && void 0 !== lV ? lV : 0;
+ ... (162 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L31-L32` → after: `L209-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L209-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L209-L246) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L31-L32)

```diff
-       } catch {
-         return
+       })),
+       yV = new Map;
+     for (const wG of KV) yV.set(wG.sourceId, Object.freeze({
+       kind: wG,
+       state: "source",
+       distance: 0
+     })), yV.set(wG.fallingId, Object.freeze({
+       kind: wG,
+       state: "falling",
+       distance: 0
+     })), wG.flowingIds.forEach(((VV, GV) => {
+       yV.set(VV, Object.freeze({
+         kind: wG,
+         state: "flowing",
+         distance: GV + 1
+       }))
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L34-L35` → after: `L248-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L248-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L248-L334) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L34-L35)

```diff
-       const XI = AI.createGain();
-       XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
+       var iV;
+       return kV
+     }
+ 
+     function LV() {
+       let VV = 0;
+       for (const GV of KV) VV = Math.max(VV, GV.stillId, GV.sourceId, GV.fallingId, ...GV.flowingIds);
+       return VV
+     }
+     var jV = FV(65188),
+       RV = FV(45272);
+     class eV {
+       constructor() {
+         this.bounds = new Int32Array(6 * RV.j), this.next = new Float64Array(4 * RV.j), this.sent = new Float64Array(4 * RV.j), this.PJ = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       EX(VV, GV, FV, kV, iV) {
+ ... (71 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L53` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L338-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L338-L339) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L53)

```diff
-       SI.ctx && SI.masterGain ? II() : vI.push(II)
+       const GV = fV.l[VV];
+       return 0 !== VV && !GV.model && !GV.gM && !GV.transTex
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L57-L66` → after: `L355-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L355-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L355-L455) · [Before (L57-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L57-L66)

```diff
-       for (; SI._html5AudioPool.length < SI.html5PoolSize;) {
-         const II = new Audio;
-         II._unlocked = !0, SI._releaseHtml5Audio(II)
-       }
-       for (const LI of SI._howls)
-         if (!LI._webAudio)
-           for (const eI of LI._getSoundIds()) {
-             var II;
-             const AI = null === (II = LI._soundById(eI)) || void 0 === II ? void 0 : II._node;
-             AI && !AI._unlocked && (AI._unlocked = !0, AI.load())
+       return {
+         xs: new Int32Array(YV),
+         ys: new Int32Array(YV),
+         zs: new Int32Array(YV),
+         ceilings: new Uint16Array(YV)
+       }
+     }
+     class CV {
+       constructor(VV, GV) {
+         this.lava = VV, this.fluidColumn = GV, this.hang = new jV.h(qV, 4, BV), this.land = new jV.h(aV, 4, BV), this.falls = Array.from({
+           length: 33
+         }, ((VV, GV) => new jV.h(function(VV) {
+           if (0 === VV) return AV;
+           const GV = TV(VV) + .05;
+           return {
+             ...AV,
+ ... (85 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L69-L76` → after: `L462-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L462-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L462-L558) · [Before (L69-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L69-L76)

```diff
-     SI._setup = function() {
-       if (null === cI || void 0 === cI || cI.call(this), SI.ctx && SI.masterGain && vI.length > 0) {
-         const LI = vI;
-         vI = [];
-         for (const eI of LI) try {
-           eI()
-         } catch (II) {
-           console.error("Audio output waiter failed", II)
+     class UV {
+       constructor() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.marginMs = VV, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
+       }
+       get isIn() {
+         return this.in
+       }
+       update(VV, GV, FV) {
+         if (VV === this.in) return !1;
+         if (this.in = VV, VV) {
+           const VV = FV - this.outSinceMs;
+           return this.fresh = Number.isNaN(VV) || VV >= 1e3 - this.marginMs, this.inSinceMs = FV, !1
+         }
+         const kV = FV - this.inSinceMs;
+         this.outSinceMs = FV;
+ ... (81 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L79-L87` → after: `L561-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L561-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L561-L788) · [Before (L79-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L79-L87)

```diff
-     }, (0, KI.m)() && (SI._unlockAudio = () => {
-       const II = SI.ctx;
-       if (SI._audioUnlocked || !II) return;
-       SI.autoUnlock = !1;
-       const LI = II.createBuffer(1, 1, 22050);
-       SI._scratchBuffer = LI;
-       const eI = new AbortController;
-       let AI = "afterPaint";
-       const XI = () => {
+       beginSweep(VV, GV, FV) {
+         NV(this.ear, VV[0], VV[1] + SV, VV[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - GV, .001)), this.upStretch = Math.max(1, 9 / Math.max(FV + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
+       }
+       offer(VV, GV, FV, kV) {
+         if (!this.loopsOn) return;
+         const iV = this.earSq(VV + .5, GV + 1, FV + .5);
+         iV < this.nearestSq && (this.nearestSq = iV, NV(this.nearest, VV + .5, GV + 1, FV + .5), NV(this.nearestCell, VV, GV, FV), this.nearestId = kV)
+       }
+       endSweep(VV, GV, FV, kV) {
+         const iV = this.nearestSq < 81;
+         this.loopsOn && (iV || kV) ? (iV || (NV(this.nearest, this.ear[0], this.ear[1] - SV, this.ear[2]), this.nearestId = -1), this.loops[1] && xV(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < xV(this.nearest[0], this.nearest[1], this.nearest[2], this.pla … [truncated]
+       }
+       pop(VV, GV) {
+         var FV;
+         if (xV(GV[0], GV[1], GV[2], this.ear) > 36) return;
+         const kV = (0, rV.h)("lavaPop");
+ ... (212 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L89-L94` → after: `L790-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L790-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L790-L807) · [Before (L89-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L89-L94)

```diff
-           if (SI._audioUnlocked) return;
-           null === (AI = SI._autoResume) || void 0 === AI || AI.call(SI);
-           const XI = II.createBufferSource();
-           XI.buffer = LI, XI.connect(II.destination), XI.start(0), II.resume().catch((() => {})), XI.onended = () => {
-             XI.disconnect(0), SI._audioUnlocked = !0, eI.abort();
-             for (const II of SI._howls) II._emit("unlock")
+           const IV = GV[eV];
+           if (0 === IV) continue;
+           this.lavaSeen = !0;
+           const dV = fV + eV % bV,
+             LV = FV[eV],
+             jV = yV + Math.floor(eV / bV);
+           if (this.lights.add(dV, KV, LV, jV), this.dripping && this.drips.consider(VV, dV, LV, jV), !VV.isBlockInLoadedChunk(dV, LV + 1, jV) || 0 !== VV.getBlockId(dV, LV + 1, jV)) continue;
+           null === (MV = this.sounds) || void 0 === MV || MV.offer(dV, LV, jV, IV), this.seen++;
+           const RV = this.seen <= QV ? this.seen - 1 : Math.floor(Math.random() * this.seen),
+             gV = LV + 1 - (XV ? (15 & this.fluidColumn[IV]) / 16 : 0);
+           RV < QV && jG(kV, RV, dV, LV, jV, IV, gV);
+           const YV = dV + .5 - lV[0],
+             wV = jV + .5 - lV[2],
+             oV = Math.max(Math.abs(gV - lV[1]), Math.abs(gV - this.feetY));
+           if (YV * YV + oV * oV + wV * wV <= VG * VG) {
+             this.nearSeen++;
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L97-L98` → after: `L841-L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L841-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L841-L842) · [Before (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L97-L98)

```diff
-         fI = () => {
-           BI(), XI()
+         onAfterRender(VV) {
+           iV.onAfterRender(FV, VV)
```

#### 12. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L100-L115` → after: `L844-L854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L844-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L844-L854) · [Before (L100-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L100-L115)

```diff
-         GI = LI => {
-           if (BI(), "inTap" === AI) {
-             if ("running" === II.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), XI()
-           } else "afterPaint" === AI && (AI = "queued", (0, aI.e)(LI.timeStamp, (() => {
-             AI = "inTap", XI()
-           })))
-         };
-       for (const aI of ["touchstart", "touchend"]) document.addEventListener(aI, fI, {
-         capture: !0,
-         signal: eI.signal
-       });
-       for (const aI of KI.e) document.addEventListener(aI, GI, {
-         capture: !0,
-         signal: eI.signal
-       })
+         onClose() {
+           iV.dispose(FV)
+         }
+       }
+     }
+   },
+   65188: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => kV,
+       h: () => KV,
+       j: () => iV
```

#### 13. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L117-L118` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L856) · [Before (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L117-L118)

```diff
-     let hI = 0;
-     const pI = null === (AI = SI._autoSuspend) || void 0 === AI ? void 0 : AI.bind(XI.Howler);
+     const kV = 1 / .6;
```

#### 14. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L120-L129` → after: `L858-L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L858-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L858-L904) · [Before (L120-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L120-L129)

```diff
-     function zI() {
-       UI();
-       const {
-         ctx: II,
-         masterGain: LI
-       } = SI;
-       return II && LI ? {
-         ctx: II,
-         destination: LI,
-         holdAwake: II => {
+     function iV(VV, GV, FV) {
+       return {
+         at: VV,
+         colours: [GV, FV],
+         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       }
+     }
+     const lV = {
+       kind: "smokePuff"
+     };
+ 
+     function fV(VV) {
+       const [
+         [GV, FV, kV],
+         [iV, lV, fV]
+       ] = VV.colours, [KV, yV] = "number" === typeof VV.alpha ? [VV.alpha, VV.alpha] : VV.alpha, IV = {
+ ... (31 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L131-L147` → after: `L906-L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L906-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L906-L949) · [Before (L131-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L131-L147)

```diff
-           (hI += II ? 1 : -1, II) ? null === (LI = SI._autoResume) || void 0 === LI || LI.call(SI): null === (eI = SI._autoSuspend) || void 0 === eI || eI.call(SI)
-         },
-         sleep: () => {
-           var LI;
-           if (hI > 0 || "suspending" === SI.state || "running" !== II.state) return;
-           dI(), null === (LI = SI._autoSuspend) || void 0 === LI || LI.call(SI);
-           const eI = SI._suspendTimer;
-           if (null === eI || void 0 === eI) return;
-           clearTimeout(eI), SI._suspendTimer = null, SI.state = "suspending";
-           const AI = () => {
-             var II, LI;
-             (SI.state = "suspended", SI._resumeAfterSuspend) && (delete SI._resumeAfterSuspend, null === (II = SI._autoResume) || void 0 === II || II.call(SI), null === (LI = SI._autoSuspend) || void 0 === LI || LI.call(SI))
-           };
-           II.suspend().then(AI, AI)
-         },
-         wake: CI
- ... (1 more removed lines; see GitHub link above)
+           return {
+             texture: null !== (FV = VV.texture) && void 0 !== FV ? FV : VV.soft ? lV : "square_particle",
+             capacity: GV,
+             minLifeTime: VV.life[0] / kV,
+             maxLifeTime: VV.life[1] / kV,
+             minEmitPower: VV.power[0] * kV,
+             maxEmitPower: VV.power[1] * kV,
+             minSize: VV.size[0],
+             maxSize: VV.size[1],
+             emitRate: 0,
+             gravity: [0, VV.lift * kV * kV, 0],
+             dir1: [-VV.spread, 1, -VV.spread],
+             dir2: [VV.spread, 1, VV.spread],
+             colorGradients: VV.ramp ? (iV = VV.ramp, iV.map((VV => {
+               let {
+                 at: GV,
+ ... (28 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L151` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L961-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L961-L962) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L151)

```diff
-       SI._suspendTimer && (clearTimeout(SI._suspendTimer), SI._suspendTimer = null)
+       return "undefined" !== typeof window && (VV = (0, iV.isMobile)(), GV = (0, kV.e)(), VV && null !== GV && lV.has(GV));
+       var VV, GV
```

#### 17. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L154-L158` → after: `L981-L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L981-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L981-L1008) · [Before (L154-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L154-L158)

```diff
-     function CI() {
-       const II = SI.ctx;
-       if (II && "running" !== II.state) {
-         if ("suspending" === SI.state) return SI._resumeAfterSuspend = !0, void II.resume().catch((() => {}));
-         dI(), II.resume().then(mI, (() => {}))
+     function KV(VV) {
+       const GV = kV.l[VV];
+       return !!GV && VV !== kV.c && !GV.model && !GV.gM && !1 !== GV.solid && !GV.fW
+     }
+     class yV {
+       constructor(VV) {
+         this.model = VV, this.reshapeOffsets = [...fV, [0, -1, 0]]
+       }
+       handles(VV) {
+         const GV = kV.l[VV];
+         return (null === GV || void 0 === GV ? void 0 : GV.model) === this.model && void 0 !== GV.attachedTop
+       }
+       affects(VV) {
+         return this.handles(VV) || KV(VV) || (0, lV.o)(kV.l[VV])
+       }
+       shape(VV, GV, FV, fV, yV) {
+ ... (12 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L162-L163` → after: `L1161-L1162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1161-L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L1161-L1162) · [Before (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L162-L163)

```diff
-     function wI() {
-       "suspending" !== SI.state ? mI() : SI._resumeAfterSuspend = !0
+     function fV(VV) {
+       return "string" !== typeof VV ? VV : Object.hasOwn(lV, VV) ? lV[VV] : null
```

#### 19. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L166-L170` → after: `L1165-L1166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1165-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L1165-L1166) · [Before (L166-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L166-L170)

```diff
-     function mI() {
-       var II;
-       SI.state = "running";
-       for (const LI of SI._howls) LI._emit("resume");
-       null === (II = SI._autoSuspend) || void 0 === II || II.call(SI)
+     function KV(VV, GV, FV) {
+       return Math.min(FV, Math.max(GV, VV))
```

#### 20. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L173-L175` → after: `L1169-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1169-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/128.js#L1169-L1191) · [Before (L173-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/128.js#L173-L175)

```diff
-     function UI() {
-       var II;
-       (SI.volume(), SI.ctx && SI.autoUnlock) && (null === (II = SI._unlockAudio) || void 0 === II || II.call(SI))
+     function yV(VV) {
+       const GV = KV(VV.durationMs, 10, 500),
+         FV = KV(VV.attackMs, 0, GV),
+         {
+           intonation: iV
+         } = VV;
+       return {
+         waveform: kV.includes(VV.waveform) ? VV.waveform : "sine",
+         pitchHz: KV(VV.pitchHz, 20, 4e3),
+         glideSemitones: KV(VV.glideSemitones, -24, 24),
+         durationMs: GV,
+         attackMs: FV,
+         releaseMs: KV(VV.releaseMs, 0, GV - FV),
+         lowpassHz: null === VV.lowpassHz ? null : KV(VV.lowpassHz, 20, 2e4),
+         volume: KV(VV.volume, 0, 2),
+         intonation: {
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [128, 129, 258];
+ export const ids = [129];
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/129.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/129.js#L4)

```diff
-   7735: (II, LI, eI) => {
+   7941: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/129.js#L15-L17) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/129.js#L15-L17)

```diff
-     var AI, XI = eI(7740),
-       aI = eI(1119),
-       KI = eI(7046);
+     var kV, iV = FV(7950),
+       lV = FV(1194),
+       fV = FV(7243);
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/129.js#L23) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/129.js#L23)

```diff
-       if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
+       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/129.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/129.js#L35)

```diff
-       XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
+       iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/129.js#L79) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/129.js#L79)

```diff
-     }, (0, KI.m)() && (SI._unlockAudio = () => {
+     }, (0, fV.l)() && (KV._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/129.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/129.js#L177)

```diff
-     pI && (SI._autoSuspend = () => hI > 0 ? XI.Howler : pI()), Promise.all([eI.e(259), eI.e(258)]).then((() => eI(13265))).catch((II => {
+     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [128, 130];
+ export const ids = [129, 130, 259];
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4-L77` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/130.js#L4) · [Before (L4-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/130.js#L4-L77)

```diff
-   38887: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       countDecodesAs: () => yI,
-       decodedAudio: () => TI
-     });
-     var AI = eI(5853),
-       XI = eI(7735);
-     const aI = XI.Howler,
-       KI = new Map;
-     let SI = 0;
-     const fI = {
-         song: 0,
-         sound: 0
-       },
-       GI = new WeakMap,
-       uI = new WeakSet;
- ... (58 more removed lines; see GitHub link above)
+   7941: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L88-L90` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/130.js#L15-L17) · [Before (L88-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/130.js#L88-L90)

```diff
-     var AI, XI = eI(7740),
-       aI = eI(1119),
-       KI = eI(7046);
+     var kV, iV = FV(7950),
+       lV = FV(1194),
+       fV = FV(7243);
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L96` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/130.js#L23) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/130.js#L96)

```diff
-       if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
+       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L108` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/130.js#L35) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/130.js#L108)

```diff
-       XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
+       iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L152` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/130.js#L79) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/130.js#L152)

```diff
-     }, (0, KI.m)() && (SI._unlockAudio = () => {
+     }, (0, fV.l)() && (KV._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L250` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/130.js#L177) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/130.js#L250)

```diff
-     pI && (SI._autoSuspend = () => hI > 0 ? XI.Howler : pI()), Promise.all([eI.e(259), eI.e(258)]).then((() => eI(13265))).catch((II => {
+     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [128, 130, 131];
+ export const ids = [129, 131];
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   38887: (II, LI, eI) => {
+   38968: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/131.js#L9-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/131.js#L9-L10)

```diff
-     var AI = eI(5853),
-       XI = eI(7735);
+     var kV = FV(5994),
+       iV = FV(7941);
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/131.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/131.js#L47)

```diff
-               SI += eI - (null !== (AI = KI.get(LI)) && void 0 !== AI ? AI : 0), KI.set(LI, eI);
+               KV += FV - (null !== (kV = fV.get(GV)) && void 0 !== kV ? kV : 0), fV.set(GV, FV);
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/131.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/131.js#L60)

```diff
-     }(0, AI.h)(TI);
+     }(0, kV.f)(MV);
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L77-L90` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/131.js#L77) · [Before (L77-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/131.js#L77-L90)

```diff
-   38930: (II, LI, eI) => {
-     async function AI(II) {
-       const LI = await fetch(II, {
-         priority: "low"
-       });
-       if (!LI.ok) throw new Error(`Fetching ${II} failed: HTTP ${LI.status}`);
-       const eI = LI.body.getReader();
-       for (; !(await eI.read()).done;);
-     }
-     eI.d(LI, {
-       d: () => AI
-     })
-   },
-   7735: (II, LI, eI) => {
+   7941: (VV, GV, FV) => {
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L101-L103` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L88-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/131.js#L88-L90) · [Before (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/131.js#L101-L103)

```diff
-     var AI, XI = eI(7740),
-       aI = eI(1119),
-       KI = eI(7046);
+     var kV, iV = FV(7950),
+       lV = FV(1194),
+       fV = FV(7243);
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L109` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/131.js#L96) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/131.js#L109)

```diff
-       if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
+       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L121` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/131.js#L108) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/131.js#L121)

```diff
-       XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
+       iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L165` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/131.js#L152) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/131.js#L165)

```diff
-     }, (0, KI.m)() && (SI._unlockAudio = () => {
+     }, (0, fV.l)() && (KV._unlockAudio = () => {
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L263` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/131.js#L250) · [Before (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/131.js#L263)

```diff
-     pI && (SI._autoSuspend = () => hI > 0 ? XI.Howler : pI()), Promise.all([eI.e(259), eI.e(258)]).then((() => eI(13265))).catch((II => {
+     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [128, 132];
+ export const ids = [129, 131, 132];
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/132.js#L4)

```diff
-   42061: (II, LI, eI) => {
+   38968: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L6-L11` → after: `L6-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L6-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/132.js#L6-L31) · [Before (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/132.js#L6-L11)

```diff
-       recoverAudio: () => SI
-     });
-     var AI = eI(1119),
-       XI = eI(7735),
-       aI = eI(7046);
-     let KI = null;
+       countDecodesAs: () => XV,
+       decodedAudio: () => MV
+     });
+     var kV = FV(5994),
+       iV = FV(7941);
+     const lV = iV.Howler,
+       fV = new Map;
+     let KV = 0;
+     const yV = {
+         song: 0,
+         sound: 0
+       },
+       IV = new WeakMap,
+       dV = new WeakSet;
+ 
+     function XV(VV, GV) {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L14-L25` → after: `L34-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L34-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/132.js#L34-L80) · [Before (L14-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/132.js#L14-L25)

```diff
-       var LI;
-       const eI = XI.howlerOutput.ctx;
-       if (!eI) return;
-       if (null === (LI = KI) || void 0 === LI || LI.abort(), KI = null, "hidden" !== document.visibilityState && ("running" === eI.state ? (0, XI.howlerResumed)() : (0, XI.resumeHowler)(), II()), "running" === eI.state) return;
-       const SI = new AbortController;
-       KI = SI;
-       const fI = II => {
-         "running" !== eI.state ? (0, AI.e)(II.timeStamp, XI.resumeHowler) : SI.abort()
-       };
-       for (const AI of aI.h) document.addEventListener(AI, fI, {
-         capture: !0,
-         signal: SI.signal
+       if (dV.has(VV)) return;
+       dV.add(VV);
+       const GV = 1 === VV.decodeAudioData.length,
+         FV = VV.decodeAudioData.bind(VV);
+       VV.decodeAudioData = (VV, kV, iV) => {
+         const dV = VV => {
+           const GV = lV._howls.filter((VV => "loaded" !== VV._state));
+           try {
+             null === kV || void 0 === kV || kV(VV)
+           } finally {
+             const FV = GV.find((VV => "loaded" === VV._state));
+             void 0 !== FV && "string" === typeof FV._src && function(VV, GV, FV) {
+               var kV;
+               KV += FV - (null !== (kV = fV.get(GV)) && void 0 !== kV ? kV : 0), fV.set(GV, FV);
+               const iV = IV.get(VV);
+               void 0 !== iV && yV[iV]++
+ ... (31 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L27-L34` → after: `L82-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L82-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/132.js#L82-L90) · [Before (L27-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/132.js#L27-L34)

```diff
-       eI.addEventListener("statechange", (() => {
-         "running" === eI.state && SI.abort()
-       }), {
-         signal: SI.signal
-       })
-     }
-   },
-   7735: (II, LI, eI) => {
+       if (!GV.ok) throw new Error(`Fetching ${VV} failed: HTTP ${GV.status}`);
+       const FV = GV.body.getReader();
+       for (; !(await FV.read()).done;);
+     }
+     FV.d(GV, {
+       c: () => kV
+     })
+   },
+   7941: (VV, GV, FV) => {
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L45-L47` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/132.js#L101-L103) · [Before (L45-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/132.js#L45-L47)

```diff
-     var AI, XI = eI(7740),
-       aI = eI(1119),
-       KI = eI(7046);
+     var kV, iV = FV(7950),
+       lV = FV(1194),
+       fV = FV(7243);
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L53` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/132.js#L109) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/132.js#L53)

```diff
-       if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
+       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L65` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/132.js#L121) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/132.js#L65)

```diff
-       XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
+       iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L109` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/132.js#L165) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/132.js#L109)

```diff
-     }, (0, KI.m)() && (SI._unlockAudio = () => {
+     }, (0, fV.l)() && (KV._unlockAudio = () => {
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L207` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/132.js#L263) · [Before (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/132.js#L207)

```diff
-     pI && (SI._autoSuspend = () => hI > 0 ? XI.Howler : pI()), Promise.all([eI.e(259), eI.e(258)]).then((() => eI(13265))).catch((II => {
+     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/133.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/133.js#L3)

```diff
- export const ids = [133];
+ export const ids = [129, 133];
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L5-L9` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/133.js#L4-L21) · [Before (L5-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/133.js#L5-L9)

```diff
-   7740: (II, LI, eI) => {
-     var AI;
-     ! function() {
-       var XI = function() {
-         this.init()
+   42071: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       recoverAudio: () => KV
+     });
+     var kV = FV(1194),
+       iV = FV(7941),
+       lV = FV(7243);
+     let fV = null;
+ 
+     function KV(VV) {
+       var GV;
+       const FV = iV.howlerOutput.ctx;
+       if (!FV) return;
+       if (null === (GV = fV) || void 0 === GV || GV.abort(), fV = null, "hidden" !== document.visibilityState && ("running" === FV.state ? (0, iV.howlerResumed)() : (0, iV.resumeHowler)(), VV()), "running" === FV.state) return;
+       const KV = new AbortController;
+       fV = KV;
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L11-L163` → after: `L23-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L23-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/133.js#L23-L106) · [Before (L11-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/133.js#L11-L163)

```diff
-       XI.prototype = {
-         init: function() {
-           var II = this || aI;
-           return II._counter = 1e3, II._html5AudioPool = [], II.html5PoolSize = 10, II._codecs = {}, II._howls = [], II._muted = !1, II._volume = 1, II._canPlayEvent = "canplaythrough", II._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, I … [truncated]
-         },
-         volume: function(II) {
-           var LI = this || aI;
-           if (II = parseFloat(II), LI.ctx || HI(), "undefined" !== typeof II && II >= 0 && II <= 1) {
-             if (LI._volume = II, LI._muted) return LI;
-             LI.usingWebAudio && LI.masterGain.gain.setValueAtTime(II, aI.ctx.currentTime);
-             for (var eI = 0; eI < LI._howls.length; eI++)
-               if (!LI._howls[eI]._webAudio)
-                 for (var AI = LI._howls[eI]._getSoundIds(), XI = 0; XI < AI.length; XI++) {
-                   var KI = LI._howls[eI]._soundById(AI[XI]);
-                   KI && KI._node && (KI._node.volume = KI._volume * II)
-                 }
- ... (137 more removed lines; see GitHub link above)
+       for (const kV of lV.g) document.addEventListener(kV, yV, {
+         capture: !0,
+         signal: KV.signal
+       });
+       FV.addEventListener("statechange", (() => {
+         "running" === FV.state && KV.abort()
+       }), {
+         signal: KV.signal
+       })
+     }
+   },
+   7941: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       Howl: () => iV.Howl,
+       Howler: () => iV.Howler,
+       howlerOutput: () => yV,
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L165-L168` → after: `L108-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L108-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/133.js#L108-L136) · [Before (L165-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/133.js#L165-L168)

```diff
-       };
-       var aI = new XI,
-         KI = function(II) {
-           II.src && 0 !== II.src.length ? this.init(II) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, fV.l)() && (KV._unlockAudio = () => {
+       const VV = KV.ctx;
+       if (KV._audioUnlocked || !VV) return;
+       KV.autoUnlock = !1;
+       const GV = VV.createBuffer(1, 1, 22050);
+       KV._scratchBuffer = GV;
+       const FV = new AbortController;
+       let kV = "afterPaint";
+       const iV = () => {
+           var kV;
+           if (KV._audioUnlocked) return;
+           null === (kV = KV._autoResume) || void 0 === kV || kV.call(KV);
+           const iV = VV.createBufferSource();
+           iV.buffer = GV, iV.connect(VV.destination), iV.start(0), VV.resume().catch((() => {})), iV.onended = () => {
+             iV.disconnect(0), KV._audioUnlocked = !0, FV.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L170-L266` → after: `L138-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L138-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/133.js#L138-L172) · [Before (L170-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/133.js#L170-L266)

```diff
-       KI.prototype = {
-         init: function(II) {
-           var LI = this;
-           return aI.ctx || HI(), LI._autoplay = II.autoplay || !1, LI._format = "string" !== typeof II.format ? II.format : [II.format], LI._html5 = II.html5 || !1, LI._muted = II.mute || !1, LI._loop = II.loop || !1, LI._pool = II.pool || 5, LI._preload = "boolean" !== typeof II … [truncated]
-             method: II.xhr && II.xhr.method ? II.xhr.method : "GET",
-             headers: II.xhr && II.xhr.headers ? II.xhr.headers : null,
-             withCredentials: !(!II.xhr || !II.xhr.withCredentials) && II.xhr.withCredentials
-           }, LI._duration = 0, LI._state = "unloaded", LI._sounds = [], LI._endTimers = {}, LI._queue = [], LI._playLock = !1, LI._onend = II.onend ? [{
-             ly: II.onend
-           }] : [], LI._onfade = II.onfade ? [{
-             ly: II.onfade
-           }] : [], LI._onload = II.onload ? [{
-             ly: II.onload
-           }] : [], LI._onloaderror = II.onloaderror ? [{
-             ly: II.onloaderror
-           }] : [], LI._onplayerror = II.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const lV of ["touchstart", "touchend"]) document.addEventListener(lV, yV, {
+         capture: !0,
+         signal: FV.signal
+       });
+       for (const lV of fV.e) document.addEventListener(lV, IV, {
+         capture: !0,
+         signal: FV.signal
+       })
+     });
+     let YV = 0;
+     const wV = null === (kV = KV._autoSuspend) || void 0 === kV ? void 0 : kV.bind(iV.Howler);
+ 
+     function oV() {
+       TV();
+       const {
+         ctx: VV,
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L268-L891` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L174-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/133.js#L174-L188) · [Before (L268-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/133.js#L268-L891)

```diff
-           if (!(GI >= HI)) {
-             var cI = SI._node;
-             if (eI._webAudio) {
-               var JI = function() {
-                 eI._playLock = !1, vI(), eI._refreshBuffer(SI);
-                 var II = SI._muted || eI._muted ? 0 : SI._volume;
-                 cI.gain.setValueAtTime(II, aI.ctx.currentTime), SI._playStart = aI.ctx.currentTime, "undefined" === typeof cI.bufferSource.start ? SI._loop ? cI.bufferSource.noteGrainOn(0, GI, 86400) : cI.bufferSource.noteGrainOn(0, GI, uI) : SI._loop ? cI.bufferSource.start(0, G … [truncated]
-                   eI._emit("play", SI._id), eI._loadQueue()
-                 }), 0)
-               };
-               "running" === aI.state && "interrupted" !== aI.ctx.state ? JI() : (eI._playLock = !0, eI.once("resume", JI), eI._clearTimer(SI._id))
-             } else {
-               var BI = function() {
-                 cI.currentTime = GI, cI.muted = SI._muted || eI._muted || aI._muted || cI.muted, cI.volume = SI._volume * aI.volume(), cI.playbackRate = SI._rate;
-                 try {
-                   var AI = cI.play();
- ... (608 more removed lines; see GitHub link above)
+           VV.suspend().then(kV, kV)
+         },
+         wake: tV
+       } : null
+     }
+ 
+     function OV() {
+       KV._suspendTimer && (clearTimeout(KV._suspendTimer), KV._suspendTimer = null)
+     }
+ 
+     function tV() {
+       const VV = KV.ctx;
+       if (VV && "running" !== VV.state) {
+         if ("suspending" === KV.state) return KV._resumeAfterSuspend = !0, void VV.resume().catch((() => {}));
+         OV(), VV.resume().then(AV, (() => {}))
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L893` → after: `L190-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L190-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/133.js#L190-L209) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/133.js#L893)

```diff
-     }()
+     }
+ 
+     function qV() {
+       "suspending" !== KV.state ? AV() : KV._resumeAfterSuspend = !0
+     }
+ 
+     function AV() {
+       var VV;
+       KV.state = "running";
+       for (const GV of KV._howls) GV._emit("resume");
+       null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
+     }
+ 
+     function TV() {
+       var VV;
+       (KV.volume(), KV.ctx && KV.autoUnlock) && (null === (VV = KV._unlockAudio) || void 0 === VV || VV.call(KV))
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4-L34` → after: `L5-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L5-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/134.js#L5-L163) · [Before (L4-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/134.js#L4-L34)

```diff
-   7758: (II, LI, eI) => {
-     eI.d(LI, {
-       A: () => TI,
-       c: () => hI,
-       g: () => vI,
-       h: () => cI,
-       k: () => uI,
-       o: () => BI,
-       s: () => HI,
-       w: () => JI,
-       x: () => yI
-     });
-     var AI = eI(73),
-       XI = eI(7766),
-       aI = eI(1905),
-       KI = eI(4686),
- ... (15 more removed lines; see GitHub link above)
+   7950: (VV, GV, FV) => {
+     var kV;
+     ! function() {
+       var iV = function() {
+         this.init()
+       };
+       iV.prototype = {
+         init: function() {
+           var VV = this || lV;
+           return VV._counter = 1e3, VV._html5AudioPool = [], VV.html5PoolSize = 10, VV._codecs = {}, VV._howls = [], VV._muted = !1, VV._volume = 1, VV._canPlayEvent = "canplaythrough", VV._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, V … [truncated]
+         },
+         volume: function(VV) {
+           var GV = this || lV;
+           if (VV = parseFloat(VV), GV.ctx || LV(), "undefined" !== typeof VV && VV >= 0 && VV <= 1) {
+             if (GV._volume = VV, GV._muted) return GV;
+             GV.usingWebAudio && GV.masterGain.gain.setValueAtTime(VV, lV.ctx.currentTime);
+ ... (143 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L36-L48` → after: `L165-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L165-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/134.js#L165-L266) · [Before (L36-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/134.js#L36-L48)

```diff
-       }
-       load(II, LI, eI) {
-         II !== this.userContext && (this.userContext = II, this.states = new Map, this.fetching.clear(), this.generations.clear());
-         const AI = this.states.get(LI);
-         if (this.fetching.has(LI) || "loaded" === (null === AI || void 0 === AI ? void 0 : AI.kind) && !eI) return;
-         this.fetching.add(LI), "loaded" !== (null === AI || void 0 === AI ? void 0 : AI.kind) && this.set(LI, fI);
-         const XI = LI === GI ? {} : {
-             dbId: LI
-           },
-           KI = this.generations.get(LI),
-           SI = eI => {
-             var AI;
-             II === this.userContext && (this.fetching.delete(LI), KI === this.generations.get(LI) && ("loaded" !== eI.kind && "loaded" === (null === (AI = this.states.get(LI)) || void 0 === AI ? void 0 : AI.kind) || this.set(LI, eI)))
+       };
+       var lV = new iV,
+         fV = function(VV) {
+           VV.src && 0 !== VV.src.length ? this.init(VV) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       fV.prototype = {
+         init: function(VV) {
+           var GV = this;
+           return lV.ctx || LV(), GV._autoplay = VV.autoplay || !1, GV._format = "string" !== typeof VV.format ? VV.format : [VV.format], GV._html5 = VV.html5 || !1, GV._muted = VV.mute || !1, GV._loop = VV.loop || !1, GV._pool = VV.pool || 5, GV._preload = "boolean" !== typeof VV … [truncated]
+             method: VV.xhr && VV.xhr.method ? VV.xhr.method : "GET",
+             headers: VV.xhr && VV.xhr.headers ? VV.xhr.headers : null,
+             withCredentials: !(!VV.xhr || !VV.xhr.withCredentials) && VV.xhr.withCredentials
+           }, GV._duration = 0, GV._state = "unloaded", GV._sounds = [], GV._endTimers = {}, GV._queue = [], GV._playLock = !1, GV._onend = VV.onend ? [{
+             cX: VV.onend
+           }] : [], GV._onfade = VV.onfade ? [{
+             cX: VV.onfade
+ ... (86 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L50-L55` → after: `L268-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L268-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/134.js#L268-L525) · [Before (L50-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/134.js#L50-L55)

```diff
-         aI.b.makeSocialApiRequest("/social/creator-monetisation/status", II, XI, {
-           retries: 2
-         }).then((II => {
-           SI("ok" === II.outcome ? {
-             kind: "loaded",
-             status: II.status
+           if (!(IV >= LV)) {
+             var RV = KV._node;
+             if (FV._webAudio) {
+               var eV = function() {
+                 FV._playLock = !1, jV(), FV._refreshBuffer(KV);
+                 var VV = KV._muted || FV._muted ? 0 : KV._volume;
+                 RV.gain.setValueAtTime(VV, lV.ctx.currentTime), KV._playStart = lV.ctx.currentTime, "undefined" === typeof RV.bufferSource.start ? KV._loop ? RV.bufferSource.noteGrainOn(0, IV, 86400) : RV.bufferSource.noteGrainOn(0, IV, dV) : KV._loop ? RV.bufferSource.start(0, I … [truncated]
+                   FV._emit("play", KV._id), FV._loadQueue()
+                 }), 0)
+               };
+               "running" === lV.state && "interrupted" !== lV.ctx.state ? eV() : (FV._playLock = !0, FV.once("resume", eV), FV._clearTimer(KV._id))
+             } else {
+               var gV = function() {
+                 RV.currentTime = IV, RV.muted = KV._muted || FV._muted || lV._muted || RV.muted, RV.volume = KV._volume * lV.volume(), RV.playbackRate = KV._rate;
+                 try {
+                   var kV = RV.play();
+ ... (242 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L57-L123` → after: `L527-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L527-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/134.js#L527-L632) · [Before (L57-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/134.js#L57-L123)

```diff
-             kind: "error"
-           })
-         })).catch((II => {
-           console.error("Failed to load creator monetisation status", II), SI({
-             kind: "error"
-           })
-         }))
-       }
-       answered(II, LI) {
-         II === this.userContext && (this.setAnswer(LI.dbId, LI), this.setAnswer(GI, LI))
-       }
-       setAnswer(II, LI) {
-         var eI;
-         this.generations.set(II, (null !== (eI = this.generations.get(II)) && void 0 !== eI ? eI : 0) + 1), this.set(II, {
-           kind: "loaded",
-           status: LI
- ... (51 more removed lines; see GitHub link above)
+             id: FV,
+             cX: GV
+           }), this
+         },
+         off: function(VV, GV, FV) {
+           var kV = this,
+             iV = kV["_on" + VV],
+             lV = 0;
+           if ("number" === typeof GV && (FV = GV, GV = null), GV || FV)
+             for (lV = 0; lV < iV.length; lV++) {
+               var fV = FV === iV[lV].id;
+               if (GV === iV[lV].cX && fV || !GV && fV) {
+                 iV.splice(lV, 1);
+                 break
+               }
+             } else if (VV) kV["_on" + VV] = [];
+ ... (90 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L125-L127` → after: `L634-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L634-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/134.js#L634-L669) · [Before (L125-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/134.js#L125-L127)

```diff
-         load(II) {
-           const LI = this.prefetched;
-           return this.prefetched = null, (null === LI || void 0 === LI ? void 0 : LI.userContext) === II ? LI.response : this.fetch(II)
+       };
+       var KV = function(VV) {
+         this._parent = VV, this.init()
+       };
+       KV.prototype = {
+         init: function() {
+           var VV = this,
+             GV = VV._parent;
+           return VV._muted = GV._muted, VV._loop = GV._loop, VV._volume = GV._volume, VV._rate = GV._rate, VV._seek = 0, VV.SX = !0, VV._ended = !0, VV._sprite = "__default", VV._id = ++lV._counter, GV._sounds.push(VV), VV.create(), VV
+         },
+         create: function() {
+           var VV = this,
+             GV = VV._parent,
+             FV = lV._muted || VV._muted || VV._parent._muted ? 0 : VV._volume;
+           return GV._webAudio ? (VV._node = "undefined" === typeof lV.ctx.createGain ? lV.ctx.createGainNode() : lV.ctx.createGain(), VV._node.gain.setValueAtTime(FV, lV.ctx.currentTime), VV._node.paused = !0, VV._node.connect(lV.masterGain)) : lV.noAudio || (VV._node = lV._obtai … [truncated]
+         },
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L129-L135` → after: `L671-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L671-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/134.js#L671-L733) · [Before (L129-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/134.js#L129-L135)

```diff
-         fetch(II) {
-           const LI = aI.b.makeSocialApiRequest("/social/creator-monetisation/agreement", II, {}, {
-             retries: 2
-           });
-           return LI.catch((II => {
-             console.error("Failed to load the creator agreement", II)
-           })), LI
+       };
+       var yV = {},
+         IV = function(VV) {
+           var GV = VV._src;
+           if (yV[GV]) return VV._duration = yV[GV].duration, void MV(VV);
+           if (/^data:[^;]+;base64,/.test(GV)) {
+             for (var FV = atob(GV.split(",")[1]), kV = new Uint8Array(FV.length), iV = 0; iV < FV.length; ++iV) kV[iV] = FV.charCodeAt(iV);
+             XV(kV.buffer, VV)
+           } else {
+             var lV = new XMLHttpRequest;
+             lV.open(VV._xhr.method, GV, !0), lV.withCredentials = VV._xhr.withCredentials, lV.responseType = "arraybuffer", VV._xhr.headers && Object.keys(VV._xhr.headers).forEach((function(GV) {
+               lV.setRequestHeader(GV, VV._xhr.headers[GV])
+             })), lV.onload = function() {
+               var GV = (lV.status + "")[0];
+               "0" === GV || "2" === GV || "3" === GV ? XV(lV.response, VV) : VV._emit("loaderror", null, "Failed loading audio file with status: " + lV.status + ".")
+             }, lV.onerror = function() {
+ ... (47 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L137-L152` → after: `L735-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L735-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/134.js#L735-L737) · [Before (L137-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/134.js#L137-L152)

```diff
-       },
-       cI = ["accountLogin", "creatorRank"];
- 
-     function JI(II, LI) {
-       const {
-         userContext: eI
-       } = (0, SI.d)(), aI = null !== II.agreement ? 0 : cI.filter((LI => !II.requirements[LI])).length, KI = LI && 0 === aI;
-       return (0, AI.useEffect)((() => {
-         if (KI && XI.b) return vI.prefetch(eI)
-       }), [KI, eI]), {
-         unmetCount: aI,
-         canAccept: KI
-       }
-     }
- 
-     function BI(II, LI) {
+       }.apply(GV, [])) || (VV.exports = kV), GV.Howler = lV, GV.Howl = fV, "undefined" !== typeof FV.g ? (FV.g.HowlerGlobal = iV, FV.g.Howler = lV, FV.g.Howl = fV, FV.g.Sound = KV) : "undefined" !== typeof window && (window.HowlerGlobal = iV, window.Howler = lV, window.Howl = fV, … [truncated]
+     }(),
+     function() {
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L154-L196` → after: `L739-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L739-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/134.js#L739-L782) · [Before (L154-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/134.js#L154-L196)

```diff
-       return II("creatorMonetise:creatorTitle", {
-         name: null !== (eI = LI.name) && void 0 !== eI ? eI : LI.dbId
-       })
-     }
-     async function hI(II, LI) {
-       return await aI.b.makeSocialApiRequest("/social/creator-monetisation/accept", II, {
-         agreementVersion: LI
-       }, {
-         retries: 1
-       })
-     }
-   },
-   9307: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => KI,
-       f: () => aI,
- ... (27 more removed lines; see GitHub link above)
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(VV) {
+         var GV = this;
+         if (!GV.ctx || !GV.ctx.listener) return GV;
+         for (var FV = GV._howls.length - 1; FV >= 0; FV--) GV._howls[FV].stereo(VV);
+         return GV
+       }, HowlerGlobal.prototype.pos = function(VV, GV, FV) {
+         var kV = this;
+         return kV.ctx && kV.ctx.listener ? (GV = "number" !== typeof GV ? kV._pos[1] : GV, FV = "number" !== typeof FV ? kV._pos[2] : FV, "number" !== typeof VV ? kV._pos : (kV._pos = [VV, GV, FV], "undefined" !== typeof kV.ctx.listener.positionX ? (kV.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(VV, GV, FV, kV, iV, lV) {
+         var fV = this;
+         if (!fV.ctx || !fV.ctx.listener) return fV;
+         var KV = fV._orientation;
+         return GV = "number" !== typeof GV ? KV[1] : GV, FV = "number" !== typeof FV ? KV[2] : FV, kV = "number" !== typeof kV ? KV[3] : kV, iV = "number" !== typeof iV ? KV[4] : iV, lV = "number" !== typeof lV ? KV[5] : lV, "number" !== typeof VV ? KV : (fV._orientation = [VV, G … [truncated]
+       }, Howl.prototype.init = (VV = Howl.prototype.init, function(GV) {
+         var FV = this;
+         return FV._orientation = GV.orientation || [1, 0, 0], FV._stereo = GV.stereo || null, FV._pos = GV.pos || null, FV._pannerAttr = {
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L198-L268` → after: `L784-L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L784-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/134.js#L784-L803) · [Before (L198-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/134.js#L198-L268)

```diff
-       }), [eI, ...LI]);
-       return [KI, (0, AI.useCallback)((II => {
-         SI((LI => "loaded" === LI.status ? {
-           status: "loaded",
-           data: II(LI.data)
-         } : LI))
-       }), [])]
-     }
- 
-     function aI(II, LI, eI, AI) {
-       return XI(II, LI, eI, AI)[0]
-     }
- 
-     function KI() {
-       for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
-       return LI.some((II => "error" === II.status)) ? "error" : LI.some((II => "loading" === II.status)) ? "loading" : "ready"
- ... (55 more removed lines; see GitHub link above)
+         for (var lV = kV._getSoundIds(FV), fV = 0; fV < lV.length; fV++) {
+           var KV = kV._soundById(lV[fV]);
+           if (KV) {
+             if ("number" !== typeof VV) return KV._stereo;
+             KV._stereo = VV, KV._pos = [VV, 0, 0], KV._node && (KV._pannerAttr.panningModel = "equalpower", KV._panner && KV._panner.pan || GV(KV, iV), "spatial" === iV ? "undefined" !== typeof KV._panner.positionX ? (KV._panner.positionX.setValueAtTime(VV, Howler.ctx.currentTime … [truncated]
+           }
+         }
+         return kV
+       }, Howl.prototype.pos = function(VV, FV, kV, iV) {
+         var lV = this;
+         if (!lV._webAudio) return lV;
+         if ("loaded" !== lV._state) return lV._queue.push({
+           event: "pos",
+           action: function() {
+             lV.pos(VV, FV, kV, iV)
+           }
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L270-L273` → after: `L805-L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L805-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/134.js#L805-L810) · [Before (L270-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/134.js#L270-L273)

```diff
-         for (let fI = XI.exec(II); fI; fI = XI.exec(II)) {
-           const eI = TI(II, LI, fI.index) - fI.index;
-           if (fI[0] = fI[0].slice(eI), fI.index += eI, aI.push(fI), !LI.global) break;
-           XI.lastIndex = KI(fI)
+         for (var fV = lV._getSoundIds(iV), KV = 0; KV < fV.length; KV++) {
+           var yV = lV._soundById(fV[KV]);
+           if (yV) {
+             if ("number" !== typeof VV) return yV._pos;
+             yV._pos = [VV, FV, kV], yV._node && (yV._panner && !yV._panner.pan || GV(yV, "spatial"), "undefined" !== typeof yV._panner.positionX ? (yV._panner.positionX.setValueAtTime(VV, Howler.ctx.currentTime), yV._panner.positionY.setValueAtTime(FV, Howler.ctx.currentTime), yV … [truncated]
+           }
```

#### 11. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L276-L283` → after: `L813-L832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L813-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/134.js#L813-L832) · [Before (L276-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/134.js#L276-L283)

```diff
-       }(II, LI, eI.notAfter) : function(II, LI, eI) {
-         const AI = new RegExp(LI.source, `${LI.flags.replace(/[gy]/g,"")}g`),
-           XI = [];
-         for (let aI = AI.exec(II); aI; aI = AI.exec(II))
-           if (!eI || eI(aI)) {
-             if (XI.push(aI), !LI.global) break;
-             "" === aI[0] && (AI.lastIndex = TI(II, LI, AI.lastIndex))
-           } else AI.lastIndex = TI(II, LI, aI.index);
+       }, Howl.prototype.orientation = function(VV, FV, kV, iV) {
+         var lV = this;
+         if (!lV._webAudio) return lV;
+         if ("loaded" !== lV._state) return lV._queue.push({
+           event: "orientation",
+           action: function() {
+             lV.orientation(VV, FV, kV, iV)
+           }
+         }), lV;
+         if (FV = "number" !== typeof FV ? lV._orientation[1] : FV, kV = "number" !== typeof kV ? lV._orientation[2] : kV, "undefined" === typeof iV) {
+           if ("number" !== typeof VV) return lV._orientation;
+           lV._orientation = [VV, FV, kV]
+         }
+         for (var fV = lV._getSoundIds(iV), KV = 0; KV < fV.length; KV++) {
+           var yV = lV._soundById(fV[KV]);
+           if (yV) {
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L285-L493` → after: `L834-L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L834-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/134.js#L834-L891) · [Before (L285-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/134.js#L285-L493)

```diff
-       }(II, LI, eI)
-     }
- 
-     function uI(II, LI, eI, AI) {
-       let XI = "",
-         aI = 0;
-       for (const KI of GI(II, LI, eI)) XI += II.slice(aI, KI.index) + AI(KI), aI = KI.index + KI[0].length;
-       return XI + II.slice(aI)
-     }
- 
-     function yI(II, LI, eI) {
-       const AI = [];
-       let XI = 0;
-       for (const aI of GI(II, LI, eI)) AI.push(II.slice(XI, aI.index)), XI = aI.index + aI[0].length;
-       return [...AI, II.slice(XI)]
-     }
- ... (193 more removed lines; see GitHub link above)
+       }, Howl.prototype.pannerAttr = function() {
+         var VV, FV, kV, iV = this,
+           lV = arguments;
+         if (!iV._webAudio) return iV;
+         if (0 === lV.length) return iV._pannerAttr;
+         if (1 === lV.length) {
+           if ("object" !== typeof lV[0]) return (kV = iV._soundById(parseInt(lV[0], 10))) ? kV._pannerAttr : iV._pannerAttr;
+           VV = lV[0], "undefined" === typeof FV && (VV.pannerAttr || (VV.pannerAttr = {
+             coneInnerAngle: VV.coneInnerAngle,
+             coneOuterAngle: VV.coneOuterAngle,
+             coneOuterGain: VV.coneOuterGain,
+             distanceModel: VV.distanceModel,
+             maxDistance: VV.maxDistance,
+             refDistance: VV.refDistance,
+             rolloffFactor: VV.rolloffFactor,
+             panningModel: VV.panningModel
+ ... (42 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L495-L498` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L893-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/134.js#L893-L894) · [Before (L495-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/134.js#L495-L498)

```diff
-       return AI
-     }
-   },
-   7778: () => {}
+     }()
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L4) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4-L11)

```diff
-   54765: II => {
-     function LI(II) {
-       var LI = new Error("Cannot find module '" + II + "'");
-       throw LI.code = "MODULE_NOT_FOUND", LI
-     }
-     LI.keys = () => [], LI.resolve = LI, LI.id = 54765, II.exports = LI
-   },
-   54832: (II, LI, eI) => {
+   7969: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L14` → after: `L7-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L7-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L7-L14) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L14)

```diff
-       f: () => XI
+       d: () => jV,
+       f: () => RV,
+       h: () => dV,
+       l: () => gV,
+       o: () => LV,
+       r: () => eV,
+       v: () => XV,
+       y: () => MV
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L16-L19` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L16-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L16-L27) · [Before (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L16-L19)

```diff
-     const AI = "Sends one question to the AI",
-       XI = {
-         title: AI,
-         "data-asks-ai": !0
+     var kV = FV(76),
+       iV = FV(7972),
+       lV = FV(2019),
+       fV = FV(4854),
+       KV = FV(1472);
+     const yV = {
+         kind: "loading"
+       },
+       IV = "own";
+     const dV = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L21-L3092` → after: `L29-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L29-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L29-L79) · [Before (L21-L3092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L21-L3092)

```diff
-   },
-   54737: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => AI
-     });
-     const AI = String.raw`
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
- ... (3056 more removed lines; see GitHub link above)
+       getState() {
+         return this.states
+       }
+       subscribe(VV) {
+         return this.listeners.add(VV), () => {
+           this.listeners.delete(VV)
+         }
+       }
+       load(VV, GV, FV) {
+         VV !== this.userContext && (this.userContext = VV, this.states = new Map, this.fetching.clear(), this.generations.clear());
+         const kV = this.states.get(GV);
+         if (this.fetching.has(GV) || "loaded" === (null === kV || void 0 === kV ? void 0 : kV.kind) && !FV) return;
+         this.fetching.add(GV), "loaded" !== (null === kV || void 0 === kV ? void 0 : kV.kind) && this.set(GV, yV);
+         const iV = GV === IV ? {} : {
+             dbId: GV
+           },
+ ... (35 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3094` → after: `L81-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L81-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L81-L93) · [Before (L3094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L3094)

```diff
- 	keepScopeOnShot?: boolean
+     function XV(VV) {
+       var GV;
+       let {
+         refresh: FV = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: iV,
+         isUserContextUpdating: lV
+       } = (0, KV.e)(), XV = null !== VV && void 0 !== VV ? VV : IV, MV = (0, fV.d)(dV);
+       return (0, kV.useEffect)((() => {
+         lV || dV.load(iV, XV, FV)
+       }), [iV, lV, XV, FV]), null !== (GV = MV.get(XV)) && void 0 !== GV ? GV : yV
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3096` → after: `L95-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L95-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L95-L138) · [Before (L3096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L3096)

```diff
- 	aimZoomFactor?: number
+     function MV(VV, GV) {
+       const FV = XV();
+       return GV || !VV ? GV : "loaded" === FV.kind ? null !== FV.status.tab : null
+     }
+     const LV = iV.e ? {
+       icon: "file-lines",
+       labelKey: "creatorMonetise:accept",
+       lineKey: "creatorMonetise:acceptLine"
+     } : {
+       icon: "sparkle",
+       labelKey: "creatorMonetise:enableButton",
+       lineKey: "creatorMonetise:enableLine"
+     };
+     const jV = new class {
+         constructor() {
+           this.prefetched = null
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3098-L3107` → after: `L140-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L140-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L140-L150) · [Before (L3098-L3107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L3098-L3107)

```diff
- 	// Kickback
- 	kickbackDecreaseRate: number
- 	minKickback?: number
- 	maxKickback?: number
- 	kickbackRate?: number
- }
- type NonOverridableStats =
- 	// Precomputed values
- 	| "msPerRound"
- 	| "msPerRoundTouchScreen"
+     function eV(VV, GV) {
+       const {
+         userContext: FV
+       } = (0, KV.e)(), lV = null !== VV.agreement ? 0 : RV.filter((GV => !VV.requirements[GV])).length, fV = GV && 0 === lV;
+       return (0, kV.useEffect)((() => {
+         if (fV && iV.e) return jV.prefetch(FV)
+       }), [fV, FV]), {
+         unmetCount: lV,
+         canAccept: fV
+       }
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3109-L3231` → after: `L152-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L152-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L152-L172) · [Before (L3109-L3231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L3109-L3231)

```diff
- 	// These two don't even work lol
- 	// TODO: Fix them
- 	| "tagSpeedMult"
- 	| "subsequentTagSpeedReductionScalar"
- type GunCategory = (_TypeOf["gunCategories"])[number]
- type WeaponComboInfo = Readonly<{
- 	comboWindowMs: number
- 	comboMultipliers: readonly number[]
- 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
- }>
- type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
- type CustomItemStat = (_TypeOf["customItemStats"])[number]
- type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
- type RecipesForItem = RecursiveReadonly<
- 	{
- 		requires: { items: ItemName[]; amt: number }[]
- ... (107 more removed lines; see GitHub link above)
+     function gV(VV, GV) {
+       var FV;
+       return VV("creatorMonetise:creatorTitle", {
+         name: null !== (FV = GV.name) && void 0 !== FV ? FV : GV.dbId
+       })
+     }
+     async function YV(VV, GV) {
+       return await lV.e.makeSocialApiRequest("/social/creator-monetisation/accept", VV, {
+         agreementVersion: GV
+       }, {
+         retries: 1
+       })
+     }
+   },
+   9556: (VV, GV, FV) => {
+     FV.d(GV, {
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3233-L3235` → after: `L174-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L174-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L174-L205) · [Before (L3233-L3235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L3233-L3235)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function iV(VV, GV, FV, iV) {
+       let {
+         keepOnReload: lV
+       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       const [fV, KV] = (0, kV.useState)({
+         status: "loading"
+       });
+       (0, kV.useEffect)((() => {
+         if (!FV) return;
+         let GV = !1;
+         return KV((VV => "loaded" === VV.status && !0 === (null === lV || void 0 === lV ? void 0 : lV(VV.data)) ? VV : {
+           status: "loading"
+         })), VV().then((VV => {
+           GV || KV({
+             status: "loaded",
+             data: VV
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3237-L4178` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L207-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L207-L209) · [Before (L3237-L4178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L3237-L4178)

```diff
- 	// If true, the item will "burst" out of the mob rather than just dropping.
- 	applyBurstImpulseToDrop?: boolean
- }>
- type MobBurstAttackInfo = Readonly<{
- 	burstAttackIntervals: readonly number[]
- }>
- type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
- type MobWarpTargetSpecialAttackInfo = Readonly<{
- 	cooldown: number
- 	range: number
- 	sound: string | null
- 	delay: number
- 	minDestinationRadius: number
- 	maxDestinationRadius: number
- 	swingArm: boolean
- 	particleOpts: TempMobParticleOpts | null
- ... (926 more removed lines; see GitHub link above)
+     function lV(VV, GV, FV, kV) {
+       return iV(VV, GV, FV, kV)[0]
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4180-L4434` → after: `L211-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L211-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L211-L220) · [Before (L4180-L4434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4180-L4434)

```diff
- type ClientOptions = {
- 		canChange: boolean
- 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
- 		blockReach: number
- 		ezBridging: boolean
- 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezBridgingGrowMs: number
- 		ezTowering: boolean
- 		/** How long an ez towering block grows before it is solid, for players who can't jump up (flying, no jump, or able to fly); everyone else jumps instead. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezToweringGrowMs: number
- 		speedMultiplier: number
- 		crouchingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		walkingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		runningSpeed: number
- ... (239 more removed lines; see GitHub link above)
+     function fV() {
+       for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
+       return GV.some((VV => "error" === VV.status)) ? "error" : GV.some((VV => "loading" === VV.status)) ? "loading" : "ready"
+     }
+   },
+   7972: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => kV
+     });
+     const kV = !0
```

#### 12. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4436` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L222) · [Before (L4436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4436)

```diff
-   7742: (II, LI, eI) => {
+   7954: (VV, GV, FV) => {
```

#### 13. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4443-L4445` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L229-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L229-L231) · [Before (L4443-L4445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4443-L4445)

```diff
-       b: () => fI,
-       e: () => GI,
-       f: () => SI,
+       c: () => yV,
+       d: () => IV,
+       g: () => KV,
```

#### 14. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4448` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L234-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L234-L235) · [Before (L4448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4448)

```diff
-       o: () => aI,
+       m: () => lV,
+       q: () => fV,
```

#### 15. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4450-L4451` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L237) · [Before (L4450-L4451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4450-L4451)

```diff
-       v: () => uI,
-       y: () => yI
+       s: () => XV
```

#### 16. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4465` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L251) · [Before (L4465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4465)

```diff
-       return II.index > 0 && new RegExp(`[${LI}]`).test(II.input[II.index - 1])
+       return VV.index > 0 && new RegExp(`[${GV}]`).test(VV.input[VV.index - 1])
```

#### 17. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4473` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L259) · [Before (L4473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4473)

```diff
-           XI = new RegExp(`[^${eI}](?:${LI.source})`, `${AI}g`),
+           iV = new RegExp(`[^${FV}](?:${GV.source})`, `${kV}g`),
```

#### 18. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4479` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L265) · [Before (L4479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4479)

```diff
-           SI = new RegExp(`(?:${LI.source})`, `${AI}y`).exec(II);
+           KV = new RegExp(`(?:${GV.source})`, `${kV}y`).exec(VV);
```

#### 19. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4491` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L277) · [Before (L4491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4491)

```diff
-         const AI = new RegExp(LI.source, `${LI.flags.replace(/[gy]/g,"")}g`),
+         const kV = new RegExp(GV.source, `${GV.flags.replace(/[gy]/g,"")}g`),
```

#### 20. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4518` → after: `L304-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L304-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L304-L333) · [Before (L4518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4518)

```diff
-       return eI + (LI.unicode && (null !== (AI = II.codePointAt(eI)) && void 0 !== AI ? AI : 0) > 65535 ? 2 : 1)
+       return FV + (GV.unicode && (null !== (kV = VV.codePointAt(FV)) && void 0 !== kV ? kV : 0) > 65535 ? 2 : 1)
+     }
+   },
+   9633: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => fV,
+       e: () => KV,
+       i: () => lV,
+       k: () => iV
+     });
+     var kV = FV(9575);
+ 
+     function iV(VV) {
+       return VV.split(" / ").pop()
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4521` → after: `L336-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L336-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L336-L348) · [Before (L4521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4521)

```diff
-   54809: II => {
+   9640: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => dV,
+       f: () => IV,
+       g: () => yV,
+       j: () => KV,
+       l: () => XV
+     });
+     var kV = FV(9577),
+       iV = FV(9633);
+     const lV = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
+       fV = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;
+ 
```

#### 22. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4523-L4524` → after: `L350-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L350-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L350-L495) · [Before (L4523-L4524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4523-L4524)

```diff
-       var LI = new Error("Cannot find module '" + II + "'");
-       throw LI.code = "MODULE_NOT_FOUND", LI
+       return (0, kV.z)(VV).some((VV => lV.test(VV)))
+     }
+ 
+     function yV(VV, GV, FV) {
+       const kV = new Map(VV.map((VV => [VV.name, VV]))),
+         lV = kV.get((0, iV.k)(GV)),
+         fV = kV.get((0, iV.k)(FV)),
+         yV = new Map,
+         IV = VV.filter((VV => {
+           const GV = yV.get(VV.type),
+             FV = null !== GV && void 0 !== GV ? GV : KV(VV.type);
+           return yV.set(VV.type, FV), FV
+         })).sort(((VV, GV) => {
+           var FV, kV;
+           return (null !== (FV = GV.players) && void 0 !== FV ? FV : -1) - (null !== (kV = VV.players) && void 0 !== kV ? kV : -1) || VV.timeMs - GV.timeMs || VV.name.localeCompare(GV.name)
+         }));
+ ... (130 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4528-L4535` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/135.js#L498) · [Before (L4528-L4535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/135.js#L4528-L4535)

```diff
-   54761: () => {},
-   54796: () => {},
-   54779: () => {},
-   54818: () => {},
-   54792: () => {},
-   54784: () => {},
-   54776: () => {},
-   54804: () => {}
+   7981: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4-L11) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L4)

```diff
-   10056: (II, LI, eI) => {
+   54541: VV => {
+     function GV(VV) {
+       var GV = new Error("Cannot find module '" + VV + "'");
+       throw GV.code = "MODULE_NOT_FOUND", GV
+     }
+     GV.keys = () => [], GV.resolve = GV, GV.id = 54541, VV.exports = GV
+   },
+   54601: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L8-L9` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L14) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L8-L9)

```diff
-       i: () => yI,
-       j: () => vI
+       h: () => iV
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L11-L69` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L16-L19) · [Before (L11-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L11-L69)

```diff
-     var AI = eI(73),
-       XI = eI(7750),
-       aI = eI(1905),
-       KI = eI(7748),
-       SI = eI(10065),
-       fI = eI(1367);
-     const GI = "shaderPackListingView",
-       uI = "shaderPackListingFilterOpen";
- 
-     function yI() {
-       var II;
-       const [LI, eI] = (0, SI.b)(GI, XI.M[0]);
-       return [null !== (II = XI.M.find((II => II === LI))) && void 0 !== II ? II : XI.M[0], eI]
-     }
- 
-     function TI() {
- ... (43 more removed lines; see GitHub link above)
+     const kV = "Sends one question to the AI",
+       iV = {
+         title: kV,
+         "data-asks-ai": !0
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L73` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L22) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L73)

```diff
-   7748: (II, LI, eI) => {
+   54516: (VV, GV, FV) => {
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L75-L100` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L24) · [Before (L75-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L75-L100)

```diff
-       $: () => SI,
-       B: () => hI,
-       E: () => FI,
-       G: () => yI,
-       K: () => nI,
-       N: () => JI,
-       P: () => iI,
-       T: () => jI,
-       V: () => KI,
-       Z: () => QI,
-       _: () => GI,
-       cb: () => NI,
-       e: () => fI,
-       f: () => pI,
-       fb: () => ZI,
-       h: () => sI,
- ... (10 more removed lines; see GitHub link above)
+       e: () => kV
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L102-L107` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L26-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L26-L35) · [Before (L102-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L102-L107)

```diff
-     var AI = eI(7750),
-       XI = eI(707),
-       aI = eI(6863);
-     const KI = "/shader-packs",
-       SI = `${KI}/publish`,
-       fI = "/docs/shaders";
+     const kV = String.raw`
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

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L109-L112` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L37-L41) · [Before (L109-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L109-L112)

```diff
-     function GI(II) {
-       return `${KI}/${encodeURIComponent(II)}`
-     }
-     let uI = null;
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L114-L119` → after: `L43-L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L43-L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L43-L1871) · [Before (L114-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L114-L119)

```diff
-     function yI(II) {
-       uI = {
-         path: II,
-         onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
-       }
-     }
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
+ ... (1813 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L121-L123` → after: `L1873-L2315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1873-L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L1873-L2315) · [Before (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L121-L123)

```diff
-     function TI() {
-       return uI
-     }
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
+ ... (427 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L125-L127` → after: `L2317-L2359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2317-L2359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L2317-L2359) · [Before (L125-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L125-L127)

```diff
-     function HI() {
-       uI = null
-     }
+ 	}
+ 	/** Game API */
+ 	declare const api: GameApi;
+ type EntityId = string
+ type Pos = [number, number, number]
+ type LifeformId = EntityId
+ type PlayerId = LifeformId
+ type PlayerDbId = string
+ type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
+ interface PlayerAttemptDamageOtherPlayerOpts {
+ 	eId: PlayerId
+ 	hitEId: PlayerId
+ 	attemptedDmgAmt: number
+ 	withItem: string
+ 	bodyPartHit?: LifeformBodyPart
+ 	attackDir?: number[]
+ ... (27 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L129-L140` → after: `L2361-L2364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2361-L2364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L2361-L2364) · [Before (L129-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L129-L140)

```diff
-     function vI(II) {
-       return II.playerHasRank("developer") || II.playerHasRank("admin")
-     }
-     const cI = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
-       JI = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sky: "shaderPackListing:filterSky",
-         sunShadows: "shaderPackListing:filterShadows",
-         strict: "shaderPackListing:filterAllGames"
-       };
+ 	// Armour
+ 	| "Protection"
+ 	| "Health"
+ 	| "Health Regen"
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L142-L144` → after: `L2366-L2368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2366-L2368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L2366-L2368) · [Before (L142-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L142-L144)

```diff
-     function BI(II, LI) {
-       return II.withFeatures.includes(LI) ? "with" : II.withoutFeatures.includes(LI) ? "without" : null
-     }
+ 	// Special Armour
+ 	| "Stomp Damage"
+ 	| "Knockback Resist"
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L146-L148` → after: `L2370-L2373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2370-L2373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L2370-L2373) · [Before (L146-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L146-L148)

```diff
-     function hI(II) {
-       return null === II ? "with" : "with" === II ? "without" : null
-     }
+ 	// Bows & Crossbows
+ 	| "Arrow Speed"
+ 	| "Arrow Damage"
+ 	| "Quick Charge"
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L150-L152` → after: `L2375-L2383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2375-L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L2375-L2383) · [Before (L150-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L150-L152)

```diff
-     function pI(II) {
-       return "with" === II ? "only" : null === II ? "include" : void 0
-     }
+ 	// Tools
+ 	| "Break Speed"
+ 	| "Momentum"
+ 	| "Mining Yield"
+ 	| "Farming Yield"
+ 	| "Mining Aura"
+ 	| "Digging Aura"
+ 	| "Lumber Aura"
+ 	| "Farming Aura"
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L154-L168` → after: `L2385-L2387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2385-L2387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L2385-L2387) · [Before (L154-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L154-L168)

```diff
-     function zI(II, LI) {
-       const eI = BI(II, LI),
-         AI = II => II.filter((II => II !== LI));
-       return {
-         withFeatures: null === eI ? [...II.withFeatures, LI] : AI(II.withFeatures),
-         withoutFeatures: "with" === eI ? [...II.withoutFeatures, LI] : AI(II.withoutFeatures)
-       }
-     }
-     const dI = "section",
-       CI = "sort",
-       wI = "filters",
-       mI = "q",
-       UI = "banned",
-       sI = "popular",
-       WI = "strict";
+ 	// Sticks
+ 	| "Horizontal Knockback"
+ 	| "Vertical Knockback"
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L170-L184` → after: `L2389-L2683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2389-L2683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L2389-L2683) · [Before (L170-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L170-L184)

```diff
-     function FI(II) {
-       var LI, eI, XI;
-       const KI = II.get(dI),
-         SI = (null !== (LI = II.get(wI)) && void 0 !== LI ? LI : WI).split(","),
-         fI = II.get(UI);
-       return {
-         section: "favourites" === KI || "mine" === KI ? KI : "explore",
-         sort: null !== (eI = AI.F.find((LI => LI === II.get(CI)))) && void 0 !== eI ? eI : sI,
-         withFeatures: cI.filter((II => SI.includes(II) && !SI.includes(`-${II}`))),
-         withoutFeatures: cI.filter((II => SI.includes(`-${II}`))),
-         searchQuery: (null === (XI = II.get(mI)) || void 0 === XI ? void 0 : XI.slice(0, AI.P)) || null,
-         pageNumber: (0, aI.i)(II.get(aI.e)),
-         banned: "only" === fI ? "with" : "include" === fI ? null : "without"
-       }
-     }
+ 	// Hang Gliders
+ 	| "Firecracker Cooldown"
+ 	| "Firecracker Boost"
+ 	| "Gliding Speed"
+ type EnchantmentTier = (_TypeOf["enchantmentTiers"])[number]
+ type CustomTextStyling = (string | EntityName | TranslatedText | StyledIcon | StyledText | ProgressBar | StyledKeyBinding)[]
+ type TranslatedText = {
+ 	translationKey: string
+ 	params?: Record<string, string | number | boolean | EntityName>
+ }
+ type EntityName = {
+ 	entityName: string
+ 	ranks?: Readonly<Rank[]>
+ 	style?: {
+ 		color?: string
+ 		colour?: string
+ ... (279 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L186-L190` → after: `L2685-L3091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2685-L3091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L2685-L3091) · [Before (L186-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L186-L190)

```diff
-     function lI(II, LI) {
-       var eI;
-       const AI = MI(LI);
-       (0, aI.j)(II, dI, "explore" === LI.section ? null : LI.section), (0, aI.j)(II, CI, LI.sort === sI ? null : LI.sort), (0, aI.j)(II, wI, AI === WI ? null : AI), (0, aI.j)(II, mI, LI.searchQuery), (0, aI.j)(II, UI, null !== (eI = pI(LI.banned)) && void 0 !== eI ? eI : null), ( … [truncated]
-     }
+ 	// Not defined on client, must be defined on server
+ 	boughtCallback?: (
+ 		playerId: PlayerId,
+ 		cost: number,
+ 		currency: string,
+ 		categoryKey: ShopCategoryKey,
+ 		itemKey: ShopItemKey,
+ 		userInput: string,
+ 		amount: number | undefined,
+ 	) => void
+ 	sell?: boolean // Optional, defaults to false. If true, the sign of "cost" is flipped. So a "cost" of -25 would give the player 25 currency AND be displayed as "25" (instead of -25)
+ 	sortPriority?: number // Descending, bigger number means closer to the top
+ 	hidden?: boolean
+ 	smp?: SmpShopItemMeta // Set by the SMP marketplace plugin only, for its own shop screens
+ 	loadout?: LoadoutShopItemMeta // Set by Cube Warfare only, for its loadout screen
+ 	bedwars?: BedwarsShopItemMeta // Set by classic and Lucky Bedwars only, for their shop skin
+ ... (391 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L192-L203` → after: `L3093-L3094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3093-L3094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L3093-L3094) · [Before (L192-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L192-L203)

```diff
-     function nI(II) {
-       const LI = new URLSearchParams;
-       return lI(LI, {
-         section: "explore",
-         sort: sI,
-         withFeatures: "strict" === II ? [II] : [II, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${KI}?${LI.toString()}`
-     }
+ 	msPerRound?: number // computed from fireRate
+ 	msPerRoundTouchScreen?: number // computed from fireRateWithHeldTouch
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L205-L207` → after: `L3096-L3097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3096-L3097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L3096-L3097) · [Before (L205-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L205-L207)

```diff
-     function DI(II) {
-       return MI(II) === WI
-     }
+ 	altYVelocityInaccuracy?: number
+ 	altInaccuracyFromJump?: number
```

#### 20. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L209-L211` → after: `L3099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L3099) · [Before (L209-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L209-L211)

```diff
-     function OI(II) {
-       return null !== II.searchQuery || "with" === II.banned || MI(II) !== WI
-     }
+ 	hasVerticalInaccuracy?: boolean
```

#### 21. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L213-L230` → after: `L3101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L3101) · [Before (L213-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L213-L230)

```diff
-     function MI(II) {
-       return cI.flatMap((LI => {
-         const eI = BI(II, LI);
-         return "with" === eI ? [LI] : "without" === eI ? [`-${LI}`] : []
-       })).join(",")
-     }
-     const NI = {
-         popular: "shaderPackListing:sortPopular",
-         updated: "shaderPackListing:sortUpdated",
-         newest: "shaderPackListing:sortNewest"
-       },
-       ZI = {
-         forest: "shaderPackListing:viewForest",
-         desert: "shaderPackListing:viewDesert",
-         water: "shaderPackListing:viewWater",
-         night: "shaderPackListing:viewNight",
- ... (2 more removed lines; see GitHub link above)
+ 	keepScopeOnShot?: boolean
```

#### 22. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L232-L234` → after: `L3103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L3103) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L232-L234)

```diff
-     function jI(II) {
-       return Math.round(100 * Math.max(0, 1 - 1 / II))
-     }
+ 	aimZoomFactor?: number
```

#### 23. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L236-L272` → after: `L3105-L3114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3105-L3114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L3105-L3114) · [Before (L236-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L236-L272)

```diff
-     function QI(II, LI, eI, XI) {
-       const aI = [];
-       II.isBanned && aI.push({
-         tone: "warning",
-         text: XI("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: KI
-       } = II;
-       if (null === II.brokenError || KI && !KI.error || aI.push({
-           tone: "warning",
-           text: XI("shaderPackListing:ownerBroken"),
-           detail: II.brokenError
-         }), null !== KI && void 0 !== KI && KI.error) aI.push({
-         tone: "warning",
- ... (21 more removed lines; see GitHub link above)
+ 	// Kickback
+ 	kickbackDecreaseRate: number
+ 	minKickback?: number
+ 	maxKickback?: number
+ 	kickbackRate?: number
+ }
+ type NonOverridableStats =
+ 	// Precomputed values
+ 	| "msPerRound"
+ 	| "msPerRoundTouchScreen"
```

#### 24. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L274-L276` → after: `L3116-L3238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3116-L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L3116-L3238) · [Before (L274-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L274-L276)

```diff
-     function iI(II) {
-       return Math.max(1, Math.round(II / 1024))
-     }
+ 	// These two don't even work lol
+ 	// TODO: Fix them
+ 	| "tagSpeedMult"
+ 	| "subsequentTagSpeedReductionScalar"
+ type GunCategory = (_TypeOf["gunCategories"])[number]
+ type WeaponComboInfo = Readonly<{
+ 	comboWindowMs: number
+ 	comboMultipliers: readonly number[]
+ 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
+ }>
+ type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
+ type CustomItemStat = (_TypeOf["customItemStats"])[number]
+ type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
+ type RecipesForItem = RecursiveReadonly<
+ 	{
+ 		requires: { items: ItemName[]; amt: number }[]
+ ... (107 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L278-L287` → after: `L3240-L3242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3240-L3242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L3240-L3242) · [Before (L278-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L278-L287)

```diff
-     function VI(II, LI, eI) {
-       return II instanceof XI.d && II.errorMessageForUser ? II.errorMessageForUser : LI(eI)
-     }
-   },
-   10065: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => aI
-     });
-     var AI = eI(73),
-       XI = eI(42);
+ 	// If a mob drops an item, then we choose a random amount within these bounds.
+ 	dropMinAmount?: number
+ 	dropMaxAmount?: number
```

#### 26. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L289-L295` → after: `L3244-L4448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3244-L4448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L3244-L4448) · [Before (L289-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L289-L295)

```diff
-     function aI(II, LI) {
-       var eI;
-       const [aI, KI] = (0, AI.useState)(null !== (eI = XI.g.getItem(II)) && void 0 !== eI ? eI : LI);
-       return [aI, LI => {
-         XI.g.setItem(II, LI), KI(LI)
-       }]
-     }
+ 	// If true, the item will "burst" out of the mob rather than just dropping.
+ 	applyBurstImpulseToDrop?: boolean
+ }>
+ type MobBurstAttackInfo = Readonly<{
+ 	burstAttackIntervals: readonly number[]
+ }>
+ type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
+ type MobWarpTargetSpecialAttackInfo = Readonly<{
+ 	cooldown: number
+ 	range: number
+ 	sound: string | null
+ 	delay: number
+ 	minDestinationRadius: number
+ 	maxDestinationRadius: number
+ 	swingArm: boolean
+ 	particleOpts: TempMobParticleOpts | null
+ ... (1189 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L297` → after: `L4450-L4455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4450-L4455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4450-L4455) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L297)

```diff
-   7750: (II, LI, eI) => {
+   7954: (VV, GV, FV) => {
+     function kV(VV) {
+       return {
+         notAfter: VV
+       }
+     }
```

#### 28. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L299-L308` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4457) · [Before (L299-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L299-L308)

```diff
-       D: () => CI,
-       F: () => aI,
-       H: () => SI,
-       I: () => KI,
-       M: () => AI,
-       O: () => TI,
-       P: () => uI,
-       R: () => dI,
-       S: () => yI,
-       V: () => GI,
+       c: () => yV,
```

#### 29. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L313-L317` → after: `L4461-L4465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4461-L4465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4461-L4465) · [Before (L313-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L313-L317)

```diff
-       l: () => zI,
-       p: () => vI,
-       s: () => wI,
-       v: () => fI,
-       z: () => XI
+       k: () => iV,
+       m: () => lV,
+       q: () => fV,
+       r: () => dV,
+       s: () => XV
```

#### 30. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L319-L337` → after: `L4467-L4468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4467-L4468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4467-L4468) · [Before (L319-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L319-L337)

```diff
-     const AI = ["forest", "desert", "water", "night", "cave"];
-     const XI = {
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
-       aI = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     const iV = kV("\\w$."),
+       lV = kV("\\w.,");
```

#### 31. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L339-L340` → after: `L4470-L4471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4470-L4471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4470-L4471) · [Before (L339-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L339-L340)

```diff
-     function GI(II, LI) {
-       return II.slice(0, LI).replace(/[\uD800-\uDBFF]$/, "")
+     function fV(VV) {
+       return GV => yV(GV, VV)
```

#### 32. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L347-L349` → after: `L4475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4475) · [Before (L347-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L347-L349)

```diff
-       const LI = II,
-         eI = null === LI || void 0 === LI ? void 0 : LI.files;
-       return "number" === typeof(null === LI || void 0 === LI ? void 0 : LI.apiVersion) && "string" === typeof LI.name && (null === LI.author || "string" === typeof LI.author) && (void 0 === LI.keepCircleShadows || "boolean" === typeof LI.keepCircleShadows) && "object" === typeof … [truncated]
+       return GV => !VV.test(GV.input.slice(0, GV.index))
```

#### 33. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L353-L359` → after: `L4479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4479) · [Before (L353-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L353-L359)

```diff
-       return {
-         apiVersion: LI.apiVersion,
-         name: II.name,
-         author: II.ownerName,
-         description: II.description || null,
-         keepCircleShadows: !0 === LI.keepCircleShadows
-       }
+       return VV.index > 0 && new RegExp(`[${GV}]`).test(VV.input[VV.index - 1])
```

#### 34. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L364-L365` → after: `L4482-L4513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4482-L4513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4482-L4513) · [Before (L364-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L364-L365)

```diff
-     function BI(II) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
+     function IV(VV, GV, FV) {
+       return function(VV) {
+         return void 0 !== VV && "function" !== typeof VV
+       }(FV) ? function(VV, GV, FV) {
+         const kV = GV.flags.replace(/[gy]/g, ""),
+           iV = new RegExp(`[^${FV}](?:${GV.source})`, `${kV}g`),
+           lV = [],
+           fV = FV => {
+             const kV = FV.index + FV[0].length;
+             return ("" === FV[0] ? MV(VV, GV, kV) : kV) - 1
+           },
+           KV = new RegExp(`(?:${GV.source})`, `${kV}y`).exec(VV);
+         if (KV) {
+           if (lV.push(KV), !GV.global) return lV;
+           iV.lastIndex = fV(KV)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L370-L372` → after: `L4516-L4520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4516-L4520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4516-L4520) · [Before (L370-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L370-L372)

```diff
-     function zI(II) {
-       var LI;
-       return II === hI || null !== (LI = null === II || void 0 === II ? void 0 : II.startsWith(pI)) && void 0 !== LI && LI
+     function dV(VV, GV, FV, kV) {
+       let iV = "",
+         lV = 0;
+       for (const fV of IV(VV, GV, FV)) iV += VV.slice(lV, fV.index) + kV(fV), lV = fV.index + fV[0].length;
+       return iV + VV.slice(lV)
```

#### 36. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L375-L376` → after: `L4523-L4527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4523-L4527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4523-L4527) · [Before (L375-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L375-L376)

```diff
-     function dI(II, LI) {
-       return `shaderPacks/${II}/${LI}.json`
+     function XV(VV, GV, FV) {
+       const kV = [];
+       let iV = 0;
+       for (const lV of IV(VV, GV, FV)) kV.push(VV.slice(iV, lV.index)), iV = lV.index + lV[0].length;
+       return [...kV, VV.slice(iV)]
```

#### 37. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L379-L380` → after: `L4530-L4532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4530-L4532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4530-L4532) · [Before (L379-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L379-L380)

```diff
-     function CI(II, LI, eI, AI) {
-       return null === LI.renderId ? wI(II, LI.baselineVersion, eI, AI) : `${II}/${function(II,LI,eI,AI){return`shaderPacks/${II}/${LI}/${eI}-${AI}.webp`}(LI.packId,LI.renderId,eI,AI)}`
+     function MV(VV, GV, FV) {
+       var kV;
+       return FV + (GV.unicode && (null !== (kV = VV.codePointAt(FV)) && void 0 !== kV ? kV : 0) > 65535 ? 2 : 1)
```

#### 38. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L382-L384` → after: `L4534-L4538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4534-L4538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4534-L4538) · [Before (L382-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L382-L384)

```diff
- 
-     function wI(II, LI, eI, AI) {
-       return `${II}/${function(II,LI,eI){return`shaderPacks/baseline/${II}/${LI}-${eI}.webp`}(LI,eI,AI)}`
+   },
+   54588: VV => {
+     function GV(VV) {
+       var GV = new Error("Cannot find module '" + VV + "'");
+       throw GV.code = "MODULE_NOT_FOUND", GV
```

#### 39. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L386` → after: `L4540-L4549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4540-L4549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/136.js#L4540-L4549) · [Before (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/136.js#L386)

```diff
-   }
+     GV.keys = () => [], GV.resolve = GV, GV.id = 54588, VV.exports = GV
+   },
+   54533: () => {},
+   54578: () => {},
+   54554: () => {},
+   54596: () => {},
+   54569: () => {},
+   54561: () => {},
+   54551: () => {},
+   54584: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137, 201];
+ export const ids = [137];
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L4-L9) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L4-L6)

```diff
-   44510: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       ShaderPackCategory: () => uL
+   10331: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => MV,
+       e: () => LV,
+       i: () => XV,
+       m: () => jV
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L8-L34` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L11-L18) · [Before (L8-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L8-L34)

```diff
-     var AI = eI(73),
-       XI = eI(1853),
-       aI = eI(1438),
-       KI = eI(121),
-       SI = eI(10102),
-       fI = eI(986),
-       GI = eI(5704),
-       uI = eI(10144),
-       yI = eI(10136),
-       TI = eI(10150),
-       HI = eI(10140),
-       vI = eI(5681),
-       cI = eI(5715),
-       JI = eI(7748),
-       BI = eI(10158),
-       hI = eI(10176),
- ... (11 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(7961),
+       lV = FV(2019),
+       fV = FV(7957),
+       KV = FV(10336),
+       yV = FV(1472);
+     const IV = "shaderPackListingView",
+       dV = "shaderPackListingFilterOpen";
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L36-L46` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L20-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L20-L23) · [Before (L36-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L36-L46)

```diff
-     function UI(II, LI, eI) {
-       return "low" === II && CI.h && (eI || null !== LI && (0, CI.m)(LI))
-     }
- 
-     function sI(II, LI) {
-       return II ? "checking" : !1 === LI ? "noWebGpu" : "unchecked"
-     }
- 
-     function WI(II, LI) {
-       const eI = (0, uI.storedPackOutcome)(II, LI);
-       return "none" !== eI.kind || "noCompiler" === eI.reason || "presetOff" === eI.reason && null !== II && null !== LI && (0, uI.shaderPackNeedsCheck)(II, LI)
+     function XV() {
+       var VV;
+       const [GV, FV] = (0, KV.c)(IV, iV.O[0]);
+       return [null !== (VV = iV.O.find((VV => VV === GV))) && void 0 !== VV ? VV : iV.O[0], FV]
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L72-L107` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L26-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L26-L29) · [Before (L72-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L72-L107)

```diff
-     function nI(II) {
-       let {
-         value: LI,
-         onChange: eI,
-         busy: AI,
-         presetsDisabled: XI,
-         lowOffered: aI = !1,
-         onlyNone: KI,
-         ownPackName: SI,
-         t: fI
-       } = II;
-       const GI = wI.map((II => {
-         const LI = lI[II];
-         return {
-           value: II,
-           label: (0, FI.jsxs)(FI.Fragment, {
- ... (20 more removed lines; see GitHub link above)
+     function MV() {
+       (0, kV.useEffect)((() => () => {
+         window.location.pathname.startsWith(fV.N) || (0, fV.k)()
+       }), [])
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L121-L124` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L33) · [Before (L121-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L121-L124)

```diff
-       const {
-         gameState: II
-       } = (0, NI.n)(["gameState"]);
-       return "landingPage" === II || "studio" === II ? "inPlace" : KI.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+       return (0, KV.c)(dV, !1)
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L129-L137` → after: `L38-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L38-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L38-L46) · [Before (L129-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L129-L137)

```diff
-         pathname: II,
-         search: LI
-       } = (0, OI.r)();
-       return function() {
-         let {
-           returnPath: eI = `${II}${LI}`,
-           leavesGame: AI = !1
-         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         (0, JI.G)(eI, !AI && (0, iI.k)(QI.h.stack())), (0, jI.l)()
+         userContext: VV,
+         isUserContextUpdating: GV
+       } = (0, yV.e)(), [FV, iV] = (0, kV.useState)(null), fV = (0, kV.useRef)(new Set);
+ 
+       function KV(VV, GV) {
+         iV((FV => {
+           const kV = new Set(FV);
+           return GV ? kV.add(VV) : kV.delete(VV), kV
+         }))
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L360-L410` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L49) · [Before (L360-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L360-L410)

```diff
-         function LI() {
-           eI(II())
-         }
-         return LI(), (0, cI.subscribeShaderPackPresetV2)(LI)
-       }), [II]), LI
-     }
- 
-     function GL(II) {
-       return null !== II && void 0 === II.preset ? II : null
-     }
- 
-     function uL(II) {
-       var LI;
-       let {
-         setApplySettingsCallback: eI
-       } = II;
- ... (35 more removed lines; see GitHub link above)
+         if (GV) return;
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L412-L432` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L51-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L51-L54) · [Before (L412-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L412-L432)

```diff
-         return async function() {
-           const LI = (0, KI.hasUsableWebGpuAdapter)(),
-             [eI, AI] = await Promise.all([(0, TI.g)(), (0, uI.loadOwnShaderPack)()]);
-           if (II) return;
-           CI(eI), MI(AI), gI(!0), qI(!1);
-           const XI = null !== eI ? (0, SI.loadPageShaderPackCompiler)() : null,
-             aI = await LI;
-           if (II) return;
-           QI(aI), aI || (0, KL.f)().then((LI => {
-             II || EI(LI)
-           }));
-           const fI = await XI;
-           if (II) return;
-           if (ZI(fI), null === eI || null === fI) return;
-           const GI = await (0, HI.withCurrentPreset)(eI, fI),
-             vI = aI && !(0, XL.b)() && (0, uI.shaderPackNeedsCheck)(GI, fI) ? await (0, yI.e)(GI, fI) : GI;
- ... (5 more removed lines; see GitHub link above)
+         return lV.e.getFavouriteShaderPacks(VV).then((VV => {
+           FV || iV(new Set(VV))
+         })).catch((VV => {
+           console.error("Failed to get favourite shader packs", VV), FV || iV(new Set)
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L436-L721` → after: `L58-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L58-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L58-L68) · [Before (L436-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L436-L721)

```diff
-       }), []);
-       const vL = null !== bI && void 0 !== bI ? bI : YI ? null : mI(dI, wI),
-         cL = GL(dI),
-         JL = null !== cL && void 0 !== cL ? cL : OI,
-         BL = {
-           checking: tI,
-           webGpuUsable: jI,
-           changePending: (0, GI.b)(),
-           compiler: NI,
-           t: pI
-         };
-       return (0, FI.jsxs)("div", {
-         className: "ShaderPackCategory SettingsMenuRightInner",
-         children: [(0, FI.jsx)("div", {
-           className: "ShaderPackIntro",
-           children: pI("shaderPack:intro")
- ... (270 more removed lines; see GitHub link above)
+       }), [VV, GV]), {
+         isFavourite: VV => null === FV ? null : FV.has(VV),
+         toggle: function(GV) {
+           if (null === FV || fV.current.has(GV)) return;
+           fV.current.add(GV);
+           const kV = !FV.has(GV);
+           KV(GV, kV), (kV ? lV.e.favouriteShaderPack(VV, GV) : lV.e.unfavouriteShaderPack(VV, GV)).catch((VV => {
+             console.error("Failed to change a favourite shader pack", VV), KV(GV, !kV)
+           })).finally((() => {
+             fV.current.delete(GV)
+           }))
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L726-L777` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L73) · [Before (L726-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L726-L777)

```diff
-   10158: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => TI
-     });
-     var AI = eI(73),
-       XI = eI(7750),
-       aI = eI(1438),
-       KI = eI(7748),
-       SI = eI(1336);
-     const fI = "\ue000",
-       GI = "\ue001",
-       uI = new RegExp(`([${fI}${GI}])`);
- 
-     function yI(II) {
-       let {
-         href: LI,
- ... (36 more removed lines; see GitHub link above)
+   7957: (VV, GV, FV) => {
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L780` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L76) · [Before (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L780)

```diff
-       B: () => hI,
+       D: () => XV,
```

#### 13. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L782` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L78-L79) · [Before (L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L782)

```diff
-       G: () => yI,
+       H: () => eV,
+       I: () => ZV,
```

#### 14. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L785` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L82) · [Before (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L785)

```diff
-       P: () => iI,
+       Q: () => rV,
```

#### 15. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L789-L790` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L88) · [Before (L789-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L789-L790)

```diff
-       _: () => GI,
-       cb: () => NI,
+       d: () => yV,
```

#### 16. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L797-L798` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L92) · [Before (L797-L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L797-L798)

```diff
-       kb: () => lI,
-       l: () => HI,
+       k: () => LV,
```

#### 17. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L800-L801` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L94-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L94-L96) · [Before (L800-L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L800-L801)

```diff
-       r: () => DI,
-       s: () => vI,
+       o: () => DV,
+       p: () => jV,
+       q: () => CV,
```

#### 18. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L803-L804` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L98-L100) · [Before (L803-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L803-L804)

```diff
-       x: () => VI,
-       y: () => cI
+       v: () => RV,
+       y: () => YV,
+       z: () => aV
```

#### 19. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L806-L808` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L102-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L102-L104) · [Before (L806-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L806-L808)

```diff
-     var AI = eI(7750),
-       XI = eI(707),
-       aI = eI(6863);
+     var kV = FV(7961),
+       iV = FV(453),
+       lV = FV(7061);
```

#### 20. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L810` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L106) · [Before (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L810)

```diff
-       SI = `${KI}/publish`,
+       KV = `${fV}/publish`,
```

#### 21. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L814` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L110) · [Before (L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L814)

```diff
-       return `${KI}/${encodeURIComponent(II)}`
+       return `${fV}/${encodeURIComponent(VV)}`
```

#### 22. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L877` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L173) · [Before (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L877)

```diff
-         SI = (null !== (LI = II.get(wI)) && void 0 !== LI ? LI : WI).split(","),
+         KV = (null !== (GV = VV.get(qV)) && void 0 !== GV ? GV : pV).split(","),
```

#### 23. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L880-L885` → after: `L176-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L176-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L176-L181) · [Before (L880-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L880-L885)

```diff
-         section: "favourites" === KI || "mine" === KI ? KI : "explore",
-         sort: null !== (eI = AI.F.find((LI => LI === II.get(CI)))) && void 0 !== eI ? eI : sI,
-         withFeatures: cI.filter((II => SI.includes(II) && !SI.includes(`-${II}`))),
-         withoutFeatures: cI.filter((II => SI.includes(`-${II}`))),
-         searchQuery: (null === (XI = II.get(mI)) || void 0 === XI ? void 0 : XI.slice(0, AI.P)) || null,
-         pageNumber: (0, aI.i)(II.get(aI.e)),
+         section: "favourites" === fV || "mine" === fV ? fV : "explore",
+         sort: null !== (FV = kV.H.find((GV => GV === VV.get(tV)))) && void 0 !== FV ? FV : cV,
+         withFeatures: RV.filter((VV => KV.includes(VV) && !KV.includes(`-${VV}`))),
+         withoutFeatures: RV.filter((VV => KV.includes(`-${VV}`))),
+         searchQuery: (null === (iV = VV.get(AV)) || void 0 === iV ? void 0 : iV.slice(0, kV.T)) || null,
+         pageNumber: (0, lV.e)(VV.get(lV.d)),
```

#### 24. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L893` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L189) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L893)

```diff
-       (0, aI.j)(II, dI, "explore" === LI.section ? null : LI.section), (0, aI.j)(II, CI, LI.sort === sI ? null : LI.sort), (0, aI.j)(II, wI, AI === WI ? null : AI), (0, aI.j)(II, mI, LI.searchQuery), (0, aI.j)(II, UI, null !== (eI = pI(LI.banned)) && void 0 !== eI ? eI : null), ( … [truncated]
+       (0, lV.h)(VV, OV, "explore" === GV.section ? null : GV.section), (0, lV.h)(VV, tV, GV.sort === cV ? null : GV.sort), (0, lV.h)(VV, qV, kV === pV ? null : kV), (0, lV.h)(VV, AV, GV.searchQuery), (0, lV.h)(VV, TV, null !== (FV = wV(GV.banned)) && void 0 !== FV ? FV : null), ( … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L906` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L202) · [Before (L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L906)

```diff
-       }), `${KI}?${LI.toString()}`
+       }), `${fV}?${GV.toString()}`
```

#### 26. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L920` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L216) · [Before (L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L920)

```diff
-         return "with" === eI ? [LI] : "without" === eI ? [`-${LI}`] : []
+         return "with" === FV ? [GV] : "without" === FV ? [`-${GV}`] : []
```

#### 27. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L957` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L253) · [Before (L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L957)

```diff
-         detail: (0, AI.l)(KI.error) ? null : KI.error
+         detail: (0, kV.q)(fV.error) ? null : fV.error
```

#### 28. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L983-L1008` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L279) · [Before (L983-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L983-L1008)

```diff
-       return II instanceof XI.d && II.errorMessageForUser ? II.errorMessageForUser : LI(eI)
-     }
-   },
-   10120: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => KI,
-       shaderPackTextures: () => SI
-     });
-     var AI = eI(7931);
-     let XI = null,
-       aI = null;
- 
-     function KI() {
-       return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: LI,
- ... (10 more removed lines; see GitHub link above)
+       return VV instanceof iV.e && VV.errorMessageForUser ? VV.errorMessageForUser : GV(FV)
```

#### 29. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1011` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L282) · [Before (L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1011)

```diff
-   10136: (II, LI, eI) => {
+   10336: (VV, GV, FV) => {
```

#### 30. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1013-L1015` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L284) · [Before (L1013-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1013-L1015)

```diff
-       d: () => uI,
-       e: () => HI,
-       i: () => yI
+       c: () => lV
```

#### 31. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1017-L1023` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L286-L287) · [Before (L1017-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1017-L1023)

```diff
-     var AI = eI(5717),
-       XI = eI(10140),
-       aI = eI(10144),
-       KI = eI(10120),
-       SI = eI(769);
-     const fI = 100,
-       GI = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var kV = FV(76),
+       iV = FV(36);
```

#### 32. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1025` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L289) · [Before (L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1025)

```diff
-     function uI(II) {
+     function lV(VV, GV) {
```

#### 33. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1027-L1116` → after: `L291-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L291-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L291-L294) · [Before (L1027-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1027-L1116)

```diff
-       const eI = null !== (LI = II.warnings) && void 0 !== LI ? LI : [],
-         AI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && GI.some((LI => II.message.includes(LI))) && eI.some((LI => LI.file === II.file && LI.line === II.line))));
-       return AI ? {
-         forWarnings: AI,
-         errors: eI,
-         warnings: []
-       } : {
-         forWarnings: AI,
-         errors: II.errors,
-         warnings: eI
-       }
-     }
- 
-     function yI(II, LI, eI) {
-       let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SI.u)();
-       return TI(II, II.Bx(LI, (0, KI.shaderPackTextures)()), eI, AI)
- ... (74 more removed lines; see GitHub link above)
+       const [lV, fV] = (0, kV.useState)(null !== (FV = iV.j.getItem(VV)) && void 0 !== FV ? FV : GV);
+       return [lV, GV => {
+         iV.j.setItem(VV, GV), fV(GV)
+       }]
```

#### 34. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1119` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L297) · [Before (L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1119)

```diff
-   7750: (II, LI, eI) => {
+   7961: (VV, GV, FV) => {
```

#### 35. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1121-L1122` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L299-L300) · [Before (L1121-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1121-L1122)

```diff
-       D: () => CI,
-       F: () => aI,
+       A: () => iV,
+       E: () => tV,
```

#### 36. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1124-L1125` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L302-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L302-L303) · [Before (L1124-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1124-L1125)

```diff
-       I: () => KI,
-       M: () => AI,
+       J: () => KV,
+       K: () => fV,
```

#### 37. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1131-L1133` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L309-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L309-L310) · [Before (L1131-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1131-L1133)

```diff
-       d: () => cI,
-       f: () => BI,
-       g: () => JI,
+       Y: () => IV,
+       e: () => RV,
```

#### 38. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1136-L1137` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L313-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L313-L315) · [Before (L1136-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1136-L1137)

```diff
-       p: () => vI,
-       s: () => wI,
+       n: () => LV,
+       q: () => oV,
+       r: () => jV,
```

#### 39. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1139` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L317) · [Before (L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1139)

```diff
-       z: () => XI
+       y: () => yV
```

#### 40. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1187` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L365) · [Before (L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1187)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
```

#### 41. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1198` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L376) · [Before (L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1198)

```diff
-       return `shaderPacks/${II}/${LI}.json`
+       return `shaderPacks/${VV}/${GV}.json`
```

#### 42. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1202` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L380) · [Before (L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1202)

```diff
-       return null === LI.renderId ? wI(II, LI.baselineVersion, eI, AI) : `${II}/${function(II,LI,eI,AI){return`shaderPacks/${II}/${LI}/${eI}-${AI}.webp`}(LI.packId,LI.renderId,eI,AI)}`
+       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
```

#### 43. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1206` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/137.js#L384) · [Before (L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/137.js#L1206)

```diff
-       return `${II}/${function(II,LI,eI){return`shaderPacks/baseline/${II}/${LI}-${eI}.webp`}(LI,eI,AI)}`
+       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [138];
+ export const ids = [138, 202];
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L4-L7)

```diff
-   43836: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => HI,
-       installListedShaderPack: () => TI
+   44575: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       ShaderPackCategory: () => dG
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9-L27` → after: `L8-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L8-L68) · [Before (L9-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L9-L27)

```diff
-     var AI = eI(7750),
-       XI = eI(7931),
-       aI = eI(1451),
-       KI = eI(10102),
-       SI = eI(7926),
-       fI = eI(5704),
-       GI = eI(5715),
-       uI = eI(10144),
-       yI = eI(10136);
-     async function TI(II) {
-       const LI = await (0, KI.loadPageShaderPackCompiler)();
-       if (null === LI) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const eI = await HI(II, LI);
- ... (3 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(116),
+       KV = FV(10375),
+       yV = FV(1035),
+       IV = FV(5846),
+       dV = FV(10411),
+       XV = FV(10405),
+       MV = FV(10419),
+       LV = FV(10409),
+       jV = FV(5822),
+       RV = FV(5860),
+       eV = FV(7957),
+       gV = FV(10423),
+       YV = FV(10440),
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L30-L31` → after: `L109-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L109-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L109-L132) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L30-L31)

```diff
-     async function HI(II, LI) {
-       const eI = await async function(II) {
+     var DV = FV(10369),
+       CV = FV(2054),
+       UV = FV(2043),
+       JV = FV(21),
+       EV = FV(2645),
+       uV = FV(2208),
+       rV = FV(1422),
+       ZV = FV(1428),
+       WV = FV(130),
+       vV = FV(10231);
+ 
+     function SV() {
+       const {
+         gameState: VV
+       } = (0, JV.l)(["gameState"]);
+       return "landingPage" === VV || "studio" === VV ? "inPlace" : fV.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L33-L35` → after: `L134-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L134-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L134-L402) · [Before (L33-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L33-L35)

```diff
-           packId: LI,
-           sourceHash: eI
-         } = II;
+           returnPath: FV = `${VV}${GV}`,
+           leavesGame: kV = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         (0, eV.D)(FV, !kV && (0, ZV.n)(rV.f.stack())), (0, uV.g)()
+       }
+     }
+ 
+     function HV(VV) {
+       const GV = PV(),
+         FV = (0, UV.useNavigatePreserveSearch)(),
+         iV = (0, kV.useRef)(!1);
+       return kV => {
+         if ("newTab" !== VV) return "inPlace" === VV ? (GV(), void FV(kV)) : void(iV.current || (iV.current = !0, async function() {
+           const VV = "shaderPackListing:leaveGameToBrowse";
+           return EV.gameBridge.latest("connectedGame").replay ? (0, vV.e)(VV) : (0, vV.i)(VV)
+         }().then((VV => {
+ ... (253 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L37-L44` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L404) · [Before (L37-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L37-L44)

```diff
-           const II = await fetch(`${aI.clientSideServerUrls.s3Url}/${(0,AI.R)(LI,eI)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!II.ok) return console.error(`Failed to download shader pack ${LI} (${II.status})`), null;
-           const XI = await II.json();
-           return "object" !== typeof XI || null === XI ? (console.error(`Shader pack ${LI}'s source isn't an object`), null) : XI
+           await GV()
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L46` → after: `L406-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L406-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L406-L408) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L46)

```diff
-           return console.error(`Failed to download shader pack ${LI}`, XI), null
+           console.error("Failed to change the shader pack", FV), dG(wV("shaderPack:unexpectedError"))
+         } finally {
+           xV(!1), hV(null)
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L48-L55` → after: `L410-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L410-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L410-L576) · [Before (L48-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L48-L55)

```diff
-       }(II);
-       if (null === eI) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: KI,
-         keepCircleShadows: fI
+       }(0, kV.useEffect)((() => {
+         let VV = !1;
+         return async function() {
+           const GV = (0, fV.hasUsableWebGpuAdapter)(),
+             [FV, kV] = await Promise.all([(0, MV.i)(), (0, dV.loadOwnShaderPack)()]);
+           if (VV) return;
+           tV(FV), UV(kV), NV(!0), xV(!1);
+           const iV = null !== FV ? (0, KV.loadPageShaderPackCompiler)() : null,
+             lV = await GV;
+           if (VV) return;
+           rV(lV), lV || (0, fG.e)().then((GV => {
+             VV || vV(GV)
+           }));
+           const yV = await iV;
+           if (VV) return;
+           if (EV(yV), null === FV || null === yV) return;
+ ... (151 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L57-L74` → after: `L578-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L578-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L578-L670) · [Before (L57-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L57-L74)

```diff
-       if (!(0, SI.i)(KI)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const GI = (0, XI.m)(eI.files);
-       if ("string" === typeof GI) return console.error(`A listed shader pack breaks the pack rules: ${GI}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const TI = await (0, yI.i)(LI, GI);
-       if (!1 === (null === TI || void 0 === TI ? void 0 : TI.ok)) return {
-         kind: "failed",
-         reason: "errors"
-       };
-       const HI = {
-         manifest: (0, AI.p)(II, {
- ... (2 more removed lines; see GitHub link above)
+       return (0, lV.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [GV.map(((VV, GV) => {
+           const FV = (0, iV.d)(VV),
+             KV = function(VV, GV) {
+               const FV = (0, iV.c)(null !== VV && void 0 !== VV ? VV : []);
+               if (0 === FV.length) return null;
+               return FV.map((VV => VV.map((VV => GV(fV[VV]))).join(", "))).join("; ")
+             }(VV.variants, kV);
+           return (0, lV.jsxs)("li", {
+             children: [FV && (0, lV.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: FV
+             }), VV.message, KV && (0, lV.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: kV("shaderPack:onlyIn", {
+ ... (77 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L76` → after: `L672-L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L672-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L672-L843) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L76)

```diff
-         files: GI
+         children: [(0, jV.jsx)("input", {
+           ...MV({
+             webkitdirectory: "true"
+           })
+         }), (0, jV.jsxs)("div", {
+           className: "ShaderPackDropZoneBody",
+           children: [GV && (0, jV.jsx)(KV.c, {}), !GV && (0, jV.jsxs)(jV.Fragment, {
+             children: [(0, jV.jsx)("div", {
+               className: "ShaderPackDropZoneIcon",
+               children: (0, jV.jsx)(yV.e, {
+                 name: "up-from-bracket"
+               })
+             }), (0, jV.jsx)("div", {
+               className: "ShaderPackDropZoneInstructions",
+               children: dV((0, LV.c)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             }), (0, jV.jsx)(LV.b, {
+ ... (156 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L79-L82` → after: `L862-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L862-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L862-L968) · [Before (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L79-L82)

```diff
-         kind: "loaded",
-         stored: (0, uI.toStoredShaderPack)(HI, TI, {
-           packId: II.packId,
-           sourceHash: II.sourceHash
+         withFeatures: null === FV ? [...VV.withFeatures, GV] : kV(VV.withFeatures),
+         withoutFeatures: "with" === FV ? [...VV.withoutFeatures, GV] : kV(VV.withoutFeatures)
+       }
+     }
+     const OV = "section",
+       tV = "sort",
+       qV = "filters",
+       AV = "q",
+       TV = "banned",
+       cV = "popular",
+       pV = "strict";
+ 
+     function aV(VV) {
+       var GV, FV, iV;
+       const fV = VV.get(OV),
+         KV = (null !== (GV = VV.get(qV)) && void 0 !== GV ? GV : pV).split(","),
+ ... (91 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L87` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L986) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L87)

```diff
-   54629: (II, LI, eI) => {
+   10393: (VV, GV, FV) => {
```

#### 13. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L89` → after: `L988-L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L988-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L988-L989) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L89)

```diff
-       followListingUpdates: () => vI
+       e: () => fV,
+       shaderPackTextures: () => KV
```

#### 14. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L91-L182` → after: `L991-L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L991-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L991-L1008) · [Before (L91-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L91-L182)

```diff
-     var AI = eI(162),
-       XI = eI(26),
-       aI = eI(1905),
-       KI = eI(1374),
-       SI = eI(10102),
-       fI = eI(7926),
-       GI = eI(5704),
-       uI = eI(43836),
-       yI = eI(10144),
-       TI = eI(10150);
-     const HI = ["apiVersion", "invalid", "errors"];
-     async function vI(II, LI) {
-       const eI = await KI.userContextManager.getCurrentUserContext(),
-         vI = await aI.b.getShaderPackVersions(eI, [LI.packId]),
-         cI = function(II, LI, eI) {
-           var AI;
- ... (76 more removed lines; see GitHub link above)
+     var kV = FV(8124);
+     let iV = null,
+       lV = null;
+ 
+     function fV() {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: GV,
+           textureNameToIndex: FV,
+           textureAnimationData: lV
+         } = VV;
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
+       })), lV
+     }
+ 
+     function KV() {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L185` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1011) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L185)

```diff
-   10136: (II, LI, eI) => {
+   10405: (VV, GV, FV) => {
```

#### 16. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L187` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1013) · [Before (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L187)

```diff
-       d: () => uI,
+       b: () => dV,
```

#### 17. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L189` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1015) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L189)

```diff
-       i: () => yI
+       h: () => XV
```

#### 18. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L191-L195` → after: `L1017-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1017-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1017-L1021) · [Before (L191-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L191-L195)

```diff
-     var AI = eI(5717),
-       XI = eI(10140),
-       aI = eI(10144),
-       KI = eI(10120),
-       SI = eI(769);
+     var kV = FV(5868),
+       iV = FV(10409),
+       lV = FV(10411),
+       fV = FV(10393),
+       KV = FV(817);
```

#### 19. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L201` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1027) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L201)

```diff
-       const eI = null !== (LI = II.warnings) && void 0 !== LI ? LI : [],
+       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
```

#### 20. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L215-L216` → after: `L1041-L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1041-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1041-L1042) · [Before (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L215-L216)

```diff
-       let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SI.u)();
-       return TI(II, II.Bx(LI, (0, KI.shaderPackTextures)()), eI, AI)
+       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
+       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
```

#### 21. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L225` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1051) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L225)

```diff
-       if (void 0 !== eI && (0, AI.z)(eI)) return vI(II, [], LI);
+       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
```

#### 22. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L258` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1084) · [Before (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L258)

```diff
-         return fI ? null : vI(II, II.Cx(eI.flat()), LI)
+         return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
```

#### 23. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L267` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1093) · [Before (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L267)

```diff
-       let fI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => LI.Bx((0, aI.storedShaderPackFiles)(II), (0, KI.shaderPackTextures)());
+       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
```

#### 24. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L269` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1095) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L269)

```diff
-       const GI = await TI(LI, fI(), (0, XI.shippedPresetOf)(II), (0, SI.u)());
+       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
```

#### 25. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L274` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1100) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L274)

```diff
-           validation: uI ? GI : {
+           validation: dV ? IV : {
```

#### 26. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L293` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1119) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L293)

```diff
-   7750: (II, LI, eI) => {
+   7961: (VV, GV, FV) => {
```

#### 27. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L295-L296` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1121-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1121-L1122) · [Before (L295-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L295-L296)

```diff
-       D: () => CI,
-       F: () => aI,
+       A: () => iV,
+       E: () => tV,
```

#### 28. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L298-L299` → after: `L1124-L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1124-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1124-L1125) · [Before (L298-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L298-L299)

```diff
-       I: () => KI,
-       M: () => AI,
+       J: () => KV,
+       K: () => fV,
```

#### 29. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L305-L307` → after: `L1131-L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1131-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1131-L1132) · [Before (L305-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L305-L307)

```diff
-       d: () => cI,
-       f: () => BI,
-       g: () => JI,
+       Y: () => IV,
+       e: () => RV,
```

#### 30. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L310-L311` → after: `L1135-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1135-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1135-L1137) · [Before (L310-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L310-L311)

```diff
-       p: () => vI,
-       s: () => wI,
+       n: () => LV,
+       q: () => oV,
+       r: () => jV,
```

#### 31. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L313` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1139) · [Before (L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L313)

```diff
-       z: () => XI
+       y: () => yV
```

#### 32. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L361` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1187) · [Before (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L361)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
```

#### 33. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L372` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1198) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L372)

```diff
-       return `shaderPacks/${II}/${LI}.json`
+       return `shaderPacks/${VV}/${GV}.json`
```

#### 34. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L376` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1202) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L376)

```diff
-       return null === LI.renderId ? wI(II, LI.baselineVersion, eI, AI) : `${II}/${function(II,LI,eI,AI){return`shaderPacks/${II}/${LI}/${eI}-${AI}.webp`}(LI.packId,LI.renderId,eI,AI)}`
+       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
```

#### 35. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L380` → after: `L1206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/138.js#L1206) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/138.js#L380)

```diff
-       return `${II}/${function(II,LI,eI){return`shaderPacks/baseline/${II}/${LI}-${eI}.webp`}(LI,eI,AI)}`
+       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L4) · [Before (L4-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L4-L90)

```diff
-   54622: (II, LI, eI) => {
-     eI.d(LI, {
-       startHarnessShaderPack: () => yI
-     });
-     var AI = eI(7750),
-       XI = eI(7931),
-       aI = eI(5735),
-       KI = eI(10102),
-       SI = eI(7926),
-       fI = eI(42080),
-       GI = eI(10120),
-       uI = eI(10136);
-     async function yI(II, LI) {
-       const {
-         stored: eI,
-         info: yI
- ... (71 more removed lines; see GitHub link above)
+   43874: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L94` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L189) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L94)

```diff
-       i: () => yI
+       h: () => XV
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L96-L100` → after: `L191-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L191-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L191-L195) · [Before (L96-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L96-L100)

```diff
-     var AI = eI(5717),
-       XI = eI(10140),
-       aI = eI(10144),
-       KI = eI(10120),
-       SI = eI(769);
+     var kV = FV(5868),
+       iV = FV(10409),
+       lV = FV(10411),
+       fV = FV(10393),
+       KV = FV(817);
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L106` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L201) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L106)

```diff
-       const eI = null !== (LI = II.warnings) && void 0 !== LI ? LI : [],
+       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L120-L121` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L215-L216) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L120-L121)

```diff
-       let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SI.u)();
-       return TI(II, II.Bx(LI, (0, KI.shaderPackTextures)()), eI, AI)
+       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
+       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L130` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L225) · [Before (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L130)

```diff
-       if (void 0 !== eI && (0, AI.z)(eI)) return vI(II, [], LI);
+       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L163` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L258) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L163)

```diff
-         return fI ? null : vI(II, II.Cx(eI.flat()), LI)
+         return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
```

#### 8. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L172` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L267) · [Before (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L172)

```diff
-       let fI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => LI.Bx((0, aI.storedShaderPackFiles)(II), (0, KI.shaderPackTextures)());
+       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
```

#### 9. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L174` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L269) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L174)

```diff
-       const GI = await TI(LI, fI(), (0, XI.shippedPresetOf)(II), (0, SI.u)());
+       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
```

#### 10. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L179` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L274) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L179)

```diff
-           validation: uI ? GI : {
+           validation: dV ? IV : {
```

#### 11. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L198` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L293) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L198)

```diff
-   7750: (II, LI, eI) => {
+   7961: (VV, GV, FV) => {
```

#### 12. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L200-L201` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L295-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L295-L296) · [Before (L200-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L200-L201)

```diff
-       D: () => CI,
-       F: () => aI,
+       A: () => iV,
+       E: () => tV,
```

#### 13. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L203-L204` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L298-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L298-L299) · [Before (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L203-L204)

```diff
-       I: () => KI,
-       M: () => AI,
+       J: () => KV,
+       K: () => fV,
```

#### 14. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L210-L212` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L305-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L305-L306) · [Before (L210-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L210-L212)

```diff
-       d: () => cI,
-       f: () => BI,
-       g: () => JI,
+       Y: () => IV,
+       e: () => RV,
```

#### 15. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L215-L216` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L309-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L309-L311) · [Before (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L215-L216)

```diff
-       p: () => vI,
-       s: () => wI,
+       n: () => LV,
+       q: () => oV,
+       r: () => jV,
```

#### 16. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L218` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L313) · [Before (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L218)

```diff
-       z: () => XI
+       y: () => yV
```

#### 17. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L266` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L361) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L266)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
```

#### 18. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L277` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L372) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L277)

```diff
-       return `shaderPacks/${II}/${LI}.json`
+       return `shaderPacks/${VV}/${GV}.json`
```

#### 19. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L281` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L376) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L281)

```diff
-       return null === LI.renderId ? wI(II, LI.baselineVersion, eI, AI) : `${II}/${function(II,LI,eI,AI){return`shaderPacks/${II}/${LI}/${eI}-${AI}.webp`}(LI.packId,LI.renderId,eI,AI)}`
+       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
```

#### 20. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L285` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/139.js#L380) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/139.js#L285)

```diff
-       return `${II}/${function(II,LI,eI){return`shaderPacks/baseline/${II}/${LI}-${eI}.webp`}(LI,eI,AI)}`
+       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/140.js#L4-L198) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/140.js#L4)

```diff
-   7758: (II, LI, eI) => {
+   54408: (VV, GV, FV) => {
+     FV.d(GV, {
+       startHarnessShaderPack: () => XV
+     });
+     var kV = FV(7961),
+       iV = FV(8124),
+       lV = FV(5888),
+       fV = FV(10375),
+       KV = FV(8120),
+       yV = FV(42096),
+       IV = FV(10393),
+       dV = FV(10405);
+     async function XV(VV, GV) {
+       const {
+         stored: FV,
+         info: XV
+ ... (179 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L7-L14` → after: `L201-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L201-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/140.js#L201-L218) · [Before (L7-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/140.js#L7-L14)

```diff
-       c: () => hI,
-       g: () => vI,
-       h: () => cI,
-       k: () => uI,
-       o: () => BI,
-       s: () => HI,
-       w: () => JI,
-       x: () => yI
+       E: () => tV,
+       H: () => lV,
+       J: () => KV,
+       K: () => fV,
+       O: () => kV,
+       S: () => MV,
+       T: () => dV,
+       U: () => OV,
+       V: () => XV,
+       Y: () => IV,
+       e: () => RV,
+       i: () => gV,
+       l: () => eV,
+       n: () => LV,
+       q: () => oV,
+       r: () => jV,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L16-L20` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/140.js#L220) · [Before (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/140.js#L16-L20)

```diff
-     var AI = eI(73),
-       XI = eI(7766),
-       aI = eI(1905),
-       KI = eI(4686),
-       SI = eI(1367);
+     const kV = ["forest", "desert", "water", "night", "cave"];
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L22` → after: `L222-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L222-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/140.js#L222-L233) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/140.js#L22)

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

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L24-L79` → after: `L235-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L235-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/140.js#L235-L269) · [Before (L24-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/140.js#L24-L79)

```diff
-       GI = "own";
-     const uI = new class {
-       constructor() {
-         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
-       }
-       getState() {
-         return this.states
-       }
-       subscribe(II) {
-         return this.listeners.add(II), () => {
-           this.listeners.delete(II)
-         }
-       }
-       load(II, LI, eI) {
-         II !== this.userContext && (this.userContext = II, this.states = new Map, this.fetching.clear(), this.generations.clear());
-         const AI = this.states.get(LI);
- ... (40 more removed lines; see GitHub link above)
+       lV = ["popular", "updated", "newest"],
+       fV = 3,
+       KV = 32,
+       yV = 300;
+ 
+     function IV(VV, GV) {
+       return VV.slice(0, GV).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const dV = 64,
+       XV = 512,
+       MV = 18e5;
+ 
+     function LV(VV) {
+       const GV = VV,
+         FV = null === GV || void 0 === GV ? void 0 : GV.files;
+       return "number" === typeof(null === GV || void 0 === GV ? void 0 : GV.apiVersion) && "string" === typeof GV.name && (null === GV.author || "string" === typeof GV.author) && (void 0 === GV.keepCircleShadows || "boolean" === typeof GV.keepCircleShadows) && "object" === typeof … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L83-L92` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/140.js#L273) · [Before (L83-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/140.js#L83-L92)

```diff
-       let {
-         refresh: eI = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: XI,
-         isUserContextUpdating: aI
-       } = (0, SI.d)(), yI = null !== II && void 0 !== II ? II : GI, TI = (0, KI.d)(uI);
-       return (0, AI.useEffect)((() => {
-         aI || uI.load(XI, yI, eI)
-       }), [XI, aI, yI, eI]), null !== (LI = TI.get(yI)) && void 0 !== LI ? LI : fI
+       return VV === YV || null !== (GV = null === VV || void 0 === VV ? void 0 : VV.startsWith(wV)) && void 0 !== GV && GV
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L96-L327` → after: `L277-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L277-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/140.js#L277-L286) · [Before (L96-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/140.js#L96-L327)

```diff
-       const eI = yI();
-       return LI || !II ? LI : "loaded" === eI.kind ? null !== eI.status.tab : null
-     }
-     const HI = XI.b ? {
-       icon: "file-lines",
-       labelKey: "creatorMonetise:accept",
-       lineKey: "creatorMonetise:acceptLine"
-     } : {
-       icon: "sparkle",
-       labelKey: "creatorMonetise:enableButton",
-       lineKey: "creatorMonetise:enableLine"
-     };
-     const vI = new class {
-         constructor() {
-           this.prefetched = null
-         }
- ... (216 more removed lines; see GitHub link above)
+       return `shaderPacks/${VV}/${GV}.json`
+     }
+ 
+     function tV(VV, GV, FV, kV) {
+       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
+     }
+ 
+     function qV(VV, GV, FV, kV) {
+       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/141.js#L4)

```diff
-   7784: (II, LI, eI) => {
+   7969: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L6` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L6-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/141.js#L6-L14) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/141.js#L6)

```diff
-       d: () => TI
+       b: () => YV,
+       d: () => jV,
+       f: () => RV,
+       h: () => dV,
+       l: () => gV,
+       o: () => LV,
+       r: () => eV,
+       v: () => XV,
+       y: () => MV
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L8-L16` → after: `L16-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L16-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/141.js#L16-L79) · [Before (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/141.js#L8-L16)

```diff
-     var AI = eI(1309),
-       XI = eI.n(AI),
-       aI = eI(1771),
-       KI = eI(1864),
-       SI = eI(5083),
-       fI = eI(813),
-       GI = eI(5043),
-       uI = eI(6367),
-       yI = eI(1336);
+     var kV = FV(76),
+       iV = FV(7972),
+       lV = FV(2019),
+       fV = FV(4854),
+       KV = FV(1472);
+     const yV = {
+         kind: "loading"
+       },
+       IV = "own";
+     const dV = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
+       }
+       getState() {
+         return this.states
+       }
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L20-L43` → after: `L84-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L84-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/141.js#L84-L162) · [Before (L20-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/141.js#L20-L43)

```diff
-         game: LI
-       } = II;
-       const eI = (0, fI.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         AI = (0, GI.e)(LI, eI),
-         TI = (0, SI.c)(AI),
-         HI = void 0 !== TI.blurhash;
-       return (0, yI.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [TI.isLoading && !HI && (0, yI.jsx)(KI.e, {
-           loaderType: "Secondary"
-         }), !TI.failed && (null !== TI.src || HI) && (0, yI.jsx)("div", {
-           className: XI()("SchematicImage", uI.j, {
-             SchematicImageFadeIn: TI.fadeIn && !HI
-           }),
-           style: (0, uI.h)(TI),
-           children: (0, yI.jsx)(uI.d, {
- ... (8 more removed lines; see GitHub link above)
+         refresh: FV = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: iV,
+         isUserContextUpdating: lV
+       } = (0, KV.e)(), XV = null !== VV && void 0 !== VV ? VV : IV, MV = (0, fV.d)(dV);
+       return (0, kV.useEffect)((() => {
+         lV || dV.load(iV, XV, FV)
+       }), [iV, lV, XV, FV]), null !== (GV = MV.get(XV)) && void 0 !== GV ? GV : yV
+     }
+ 
+     function MV(VV, GV) {
+       const FV = XV();
+       return GV || !VV ? GV : "loaded" === FV.kind ? null !== FV.status.tab : null
+     }
+     const LV = iV.e ? {
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L47` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/141.js#L166) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/141.js#L47)

```diff
-   7773: (II, LI, eI) => {
+   7967: (VV, GV, FV) => {
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L51-L53` → after: `L170-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L170-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/141.js#L170-L209) · [Before (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/141.js#L51-L53)

```diff
-     eI(7778);
-     var AI = eI(73),
-       XI = eI(1309),
+     var kV = FV(2054),
+       iV = FV(76),
+       lV = FV(1565),
+       fV = FV(1472),
+       KV = FV(1463),
+       yV = FV(2910),
+       IV = FV(2043),
+       dV = FV(1988),
+       XV = FV(1455),
+       MV = FV(1422),
+       LV = FV(1979),
+       jV = FV(5393),
+       RV = FV(2069),
+       eV = FV(1897),
+       gV = FV(1444);
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L55-L72` → after: `L211-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L211-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/141.js#L211-L252) · [Before (L55-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/141.js#L55-L72)

```diff
-       KI = eI(435),
-       SI = eI(1285),
-       fI = eI(424),
-       GI = eI(1438),
-       uI = eI(1367),
-       yI = eI(1905),
-       TI = eI(7784),
-       HI = eI(1853),
-       vI = eI(7793),
-       cI = eI(1864),
-       JI = eI(1921),
-       BI = eI(3012),
-       hI = eI(1771),
-       pI = eI(1276),
-       zI = eI(4348),
-       dI = eI(7799),
- ... (2 more removed lines; see GitHub link above)
+       OV = FV(7969);
+ 
+     function tV(VV) {
+       var GV;
+       let {
+         active: FV,
+         isPortrait: kV
+       } = VV;
+       const {
+         t: iV
+       } = (0, lV.D)(), fV = (0, OV.v)(), KV = "loaded" === fV.kind ? fV.status : null, yV = null !== (GV = null === KV || void 0 === KV ? void 0 : KV.tab) && void 0 !== GV ? GV : null;
+       if (null === yV && !0 !== (null === KV || void 0 === KV ? void 0 : KV.viewerIsDeveloper)) return null;
+       const IV = "monetiseOnboarding" === yV;
+       return (0, gV.jsxs)(YV, {
+         tab: "monetise",
+         icon: "sparkle",
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L77-L114` → after: `L257-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L257-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/141.js#L257-L306) · [Before (L77-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/141.js#L77-L114)

```diff
-       } = (0, GI.C)(), LI = (0, JI.useNavigatePreserveSearch)(), eI = (0, zI.p)(), XI = (0, AI.useMemo)((() => [...pI.e].sort(((LI, AI) => {
-         var XI, aI;
-         const KI = (null !== (XI = (0, zI.b)(AI, eI)) && void 0 !== XI ? XI : 0) - (null !== (aI = (0, zI.b)(LI, eI)) && void 0 !== aI ? aI : 0);
-         return 0 !== KI ? KI : (0, CI.q)(LI, II).localeCompare((0, CI.q)(AI, II))
-       }))), [eI, II]);
-       return (0, wI.jsxs)(wI.Fragment, {
-         children: [(0, wI.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, wI.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: II("studio:firstPartyGames")
-           })
-         }), (0, wI.jsx)(vI.b, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
- ... (22 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), GV = (0, IV.useNavigatePreserveSearch)(), FV = (0, kV.o)(), {
+         isUserContextUpdating: eV
+       } = (0, fV.e)(), wV = (0, yV.h)("studio"), oV = (0, KV.y)(), OV = (AV = FV.pathname).startsWith(RV.t) ? null : AV.startsWith(RV.u.docs) ? "docs" : AV.startsWith(RV.u.leaderboard) ? "leaderboard" : AV.startsWith(RV.u.monetise) ? "monetise" : "myGames";
+       var AV;
+       const TV = function(VV) {
+         return VV.startsWith(RV.t) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: RV.u.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+         }
+       }(FV.pathname);
+       return (0, iV.useEffect)((() => {
+ ... (34 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L116-L117` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L308-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/141.js#L308-L318) · [Before (L116-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/141.js#L116-L117)

```diff
-             })
-           }
+             })]
+           }), (0, gV.jsxs)("main", {
+             className: "StudioBottom",
+             children: [eV && (0, gV.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, gV.jsx)(dV.c, {})
+             }), !eV && (0, gV.jsx)("div", {
+               className: "StudioContent",
+               children: (0, gV.jsx)(kV.f, {})
+             })]
+           })]
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L235` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/141.js#L323) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/141.js#L235)

```diff
-   7799: (II, LI, eI) => {
+   7972: (VV, GV, FV) => {
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L237-L238` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/141.js#L325) · [Before (L237-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/141.js#L237-L238)

```diff
-       d: () => uI,
-       g: () => GI
+       e: () => kV
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L240-L333` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L327-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/141.js#L327-L328) · [Before (L240-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/141.js#L240-L333)

```diff
-     var AI = eI(424),
-       XI = eI(1438),
-       aI = eI(1745),
-       KI = eI(1950),
-       SI = eI(1336);
- 
-     function fI(II) {
-       let {
-         ccu: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, XI.C)(), KI = eI("studio:liveCcu", {
-         players: (0, AI.D)(LI)
-       });
-       return (0, SI.jsx)(aI.c, {
- ... (78 more removed lines; see GitHub link above)
+     const kV = !0
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L4)

```diff
-   7784: (II, LI, eI) => {
+   7988: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L8)

```diff
-     var AI = eI(1309),
+     var kV = FV(1414),
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L10-L16) · [Before (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L10-L16)

```diff
-       aI = eI(1771),
-       KI = eI(1864),
-       SI = eI(5083),
-       fI = eI(813),
-       GI = eI(5043),
-       uI = eI(6367),
-       yI = eI(1336);
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L23-L24) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L23-L24)

```diff
-         AI = (0, GI.e)(LI, eI),
-         TI = (0, SI.c)(AI),
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L28)

```diff
-         children: [TI.isLoading && !HI && (0, yI.jsx)(KI.e, {
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L31)

```diff
-           className: XI()("SchematicImage", uI.j, {
+           className: iV()("SchematicImage", dV.h, {
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L34)

```diff
-           style: (0, uI.h)(TI),
+           style: (0, dV.g)(MV),
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L40) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L40)

```diff
-           children: (0, yI.jsx)(aI.d, {
+           children: (0, XV.jsx)(lV.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L47)

```diff
-   9458: (II, LI, eI) => {
+   7979: (VV, GV, FV) => {
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L51-L53) · [Before (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L51-L53)

```diff
-     eI(7778);
-     var AI = eI(73),
-       XI = eI(1309),
+     FV(7981);
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L55-L145` → after: `L55-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L55-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L55-L72) · [Before (L55-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L55-L145)

```diff
-       KI = eI(435),
-       SI = eI(9451),
-       fI = eI(1285),
-       GI = eI(424),
-       uI = eI(1276),
-       yI = eI(1438),
-       TI = eI(1905),
-       HI = eI(6391),
-       vI = eI(1367),
-       cI = eI(7784),
-       JI = eI(4810),
-       BI = eI(4812),
-       hI = eI(1853),
-       pI = eI(6867),
-       zI = eI(7793),
-       dI = eI(1864),
- ... (75 more removed lines; see GitHub link above)
+       fV = FV(481),
+       KV = FV(1387),
+       yV = FV(786),
+       IV = FV(1565),
+       dV = FV(1472),
+       XV = FV(2019),
+       MV = FV(7988),
+       LV = FV(1979),
+       jV = FV(7990),
+       RV = FV(1988),
+       eV = FV(2043),
+       gV = FV(3101),
+       YV = FV(1897),
+       wV = FV(1378),
+       oV = FV(4512),
+       OV = FV(7996),
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L151-L257` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L77-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L77-L82) · [Before (L151-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L151-L257)

```diff
-       } = (0, yI.C)(), XI = (0, CI.useNavigatePreserveSearch)(), {
-         userContext: aI,
-         isUserContextUpdating: WI
-       } = (0, vI.d)(), ZI = (0, mI.p)(), [VI, EI] = (0, wI.o)(), xI = (YI = VI.get(OI), nI.some((II => II.scope === YI)) ? YI : NI);
-       var YI;
-       const rI = function(II) {
-           return KI.eb.includes(II) ? II : null
-         }(VI.get(MI)),
-         RI = (0, wI.i)(VI.get(wI.e)),
-         [qI, tI] = (0, AI.useState)(null),
-         [gI, PI] = (0, AI.useState)(!1);
- 
-       function bI(II) {
-         EI((LI => {
-           (0, wI.j)(LI, OI, II.scope === NI ? null : II.scope), (0, wI.j)(LI, MI, II.category), (0, wI.n)(LI, II.page)
-         }))
- ... (91 more removed lines; see GitHub link above)
+       } = (0, IV.D)(), GV = (0, eV.useNavigatePreserveSearch)(), FV = (0, oV.i)(), iV = (0, kV.useMemo)((() => [...wV.c].sort(((GV, kV) => {
+         var iV, lV;
+         const fV = (null !== (iV = (0, oV.d)(kV, FV)) && void 0 !== iV ? iV : 0) - (null !== (lV = (0, oV.d)(GV, FV)) && void 0 !== lV ? lV : 0);
+         return 0 !== fV ? fV : (0, tV.n)(GV, VV).localeCompare((0, tV.n)(kV, VV))
+       }))), [FV, VV]);
+       return (0, qV.jsxs)(qV.Fragment, {
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L262-L359` → after: `L87-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L87-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L87-L104) · [Before (L262-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L262-L359)

```diff
-             children: eI("studio:leaderboard")
-           })
-         }), (0, lI.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!IL && (0, lI.jsx)("div", {
-             children: eI("studio:leaderboardBanner")
-           }), IL && (0, lI.jsx)("div", {
-             children: eI("studio:leaderboardDormantBanner")
-           }), (0, lI.jsx)("div", {
-             children: eI("studio:leaderboardMetricsBanner", {
-               days: KI.nb
-             })
-           })]
-         }), kI && (0, lI.jsx)("div", {
-           className: "StudioLeaderboardScopes",
-           children: nI.map((II => (0, lI.jsx)(hI.W, {
- ... (82 more removed lines; see GitHub link above)
+             children: VV("studio:firstPartyGames")
+           })
+         }), (0, qV.jsx)(jV.b, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: VV("general:game")
+           }, {
+             key: "ccu",
+             header: VV("studio:metricCcu")
+           }],
+           rows: iV,
+           getRowKey: VV => VV,
+           renderRow: kV => {
+             var iV;
+             return (0, qV.jsxs)("tr", {
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L361-L362` → after: `L106-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L106-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L106-L112) · [Before (L361-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L361-L362)

```diff
-               children: [(0, lI.jsx)(jI, {
-                 position: II.position
+               children: [(0, qV.jsx)("td", {
+                 children: (0, qV.jsx)(OV.c, {
+                   thumbnail: (0, qV.jsx)(OV.b, {
+                     game: kV
+                   }),
+                   name: (0, tV.n)(kV, VV)
+                 })
```

#### 15. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L364-L384` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L114) · [Before (L364-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L364-L384)

```diff
-                 children: (0, lI.jsx)(sI.g, {
-                   thumbnail: II.thumbnail,
-                   name: II.name,
-                   ccu: IL ? null : II.ccu
-                 })
-               }), (0, lI.jsxs)("td", {
-                 className: "StudioLeaderboardOwner",
-                 children: [null === II.owner && "-", null !== II.owner && (0, lI.jsx)(JI.h, {
-                   playerSocialPreview: II.owner,
-                   showLocation: !1
-                 })]
-               }), null === rI && (0, lI.jsx)("td", {
-                 children: (0, KI.yb)(II.category)
-               }), kI && (0, lI.jsx)(iI, {
-                 discoverability: II.discoverability
-               }), (0, lI.jsx)(QI, {
- ... (5 more removed lines; see GitHub link above)
+                 children: (0, yV.I)(null !== (iV = (0, oV.d)(kV, FV)) && void 0 !== iV ? iV : 0)
```

#### 16. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L402-L417` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L121-L122) · [Before (L402-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L402-L417)

```diff
-   },
-   7799: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => uI,
-       g: () => GI
-     });
-     var AI = eI(424),
-       XI = eI(1438),
-       aI = eI(1745),
-       KI = eI(1950),
-       SI = eI(1336);
- 
-     function fI(II) {
-       let {
-         ccu: LI
-       } = II;
+ 
+     function TV() {
```

#### 17. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L420-L421` → after: `L125-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L125-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L125-L253) · [Before (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L420-L421)

```diff
-       } = (0, XI.C)(), KI = eI("studio:liveCcu", {
-         players: (0, AI.D)(LI)
+       } = (0, IV.D)(), GV = (0, eV.useNavigatePreserveSearch)(), {
+         userContext: FV,
+         isUserContextUpdating: iV
+       } = (0, dV.e)(), {
+         isCreating: wV,
+         create: oV
+       } = (0, gV.j)(), [TV, cV] = (0, kV.useState)(null), [pV, aV] = (0, kV.useState)(null), [BV, mV] = (0, kV.useState)(!1);
+       (0, kV.useEffect)((() => {
+         iV || (mV(!1), XV.e.getPublishedGamePreviews(FV, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+ ... (113 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L423` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L255) · [Before (L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L423)

```diff
-       return (0, SI.jsx)(aI.c, {
+       return (0, KV.jsx)(lV.i, {
```

#### 19. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L430` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L262) · [Before (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L430)

```diff
-           children: (0, AI.D)(LI)
+           children: (0, kV.I)(GV)
```

#### 20. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L461` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L293) · [Before (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L461)

```diff
-         src: (0, KI.n)(LI),
+         src: (0, fV.j)(GV),
```

#### 21. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L466-L542` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L298) · [Before (L466-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L466-L542)

```diff
-   9464: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => yI,
-       f: () => uI,
-       i: () => GI
-     });
-     var AI = eI(9451),
-       XI = eI(424),
-       aI = eI(1438),
-       KI = eI(4089),
-       SI = eI(1745),
-       fI = eI(1336);
- 
-     function GI(II) {
-       const LI = (0, AI.c)(II);
-       return 0 === LI ? (0, XI.D)(Math.round(II)) : II.toLocaleString(void 0, {
- ... (61 more removed lines; see GitHub link above)
+   7990: (VV, GV, FV) => {
```

#### 22. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L546-L547` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L302-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L302-L303) · [Before (L546-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L546-L547)

```diff
-     var AI = eI(73),
-       XI = eI(1309),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 23. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L549` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L305) · [Before (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L549)

```diff
-       KI = eI(1336);
+       fV = FV(1444);
```

#### 24. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L577-L608` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/142.js#L333) · [Before (L577-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/142.js#L577-L608)

```diff
-   9451: (II, LI, eI) => {
-     function AI(II) {
-       return Math.round(10 * II) >= 1e3 ? 0 : Math.round(100 * II) < 100 ? 2 : 1
-     }
- 
-     function XI(II) {
-       const {
-         earningsPerPlayer_total: LI,
-         earningsPerPlayer_superGems: eI,
-         earningsPerPlayer_memberCores: AI
-       } = II;
-       return void 0 === LI || void 0 === eI || void 0 === AI ? null : {
-         total: LI,
-         superGems: eI,
-         memberCores: AI
-       }
- ... (16 more removed lines; see GitHub link above)
+   7981: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L95` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L4) · [Before (L4-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L4-L95)

```diff
-   42380: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => JI,
-       h: () => hI,
-       k: () => HI,
-       n: () => zI,
-       o: () => TI,
-       r: () => pI,
-       v: () => BI
-     });
-     var AI = eI(39175),
-       XI = eI(4155),
-       aI = eI(4162),
-       KI = eI(12583),
-       SI = eI(1840),
-       fI = eI(6488),
- ... (76 more removed lines; see GitHub link above)
+   7988: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L99` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L8) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L99)

```diff
-     var AI = eI(1309),
+     var kV = FV(1414),
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L101-L107` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L10-L16) · [Before (L101-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L101-L107)

```diff
-       aI = eI(1771),
-       KI = eI(1864),
-       SI = eI(5083),
-       fI = eI(813),
-       GI = eI(5043),
-       uI = eI(6367),
-       yI = eI(1336);
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L114-L115` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L23-L24) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L114-L115)

```diff
-         AI = (0, GI.e)(LI, eI),
-         TI = (0, SI.c)(AI),
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
```

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L119` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L28) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L119)

```diff
-         children: [TI.isLoading && !HI && (0, yI.jsx)(KI.e, {
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
```

#### 6. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L122` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L31) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L122)

```diff
-           className: XI()("SchematicImage", uI.j, {
+           className: iV()("SchematicImage", dV.h, {
```

#### 7. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L125` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L34) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L125)

```diff
-           style: (0, uI.h)(TI),
+           style: (0, dV.g)(MV),
```

#### 8. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L131` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L40) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L131)

```diff
-           children: (0, yI.jsx)(aI.d, {
+           children: (0, XV.jsx)(lV.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L138` → after: `L47-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L47-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L47-L532) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L138)

```diff
-   39175: (II, LI, eI) => {
+   9711: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => WV
+     });
+     FV(7981);
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(481),
+       KV = FV(9704),
+       yV = FV(1387),
+       IV = FV(786),
+       dV = FV(1378),
+       XV = FV(1565),
+       MV = FV(2019),
+       LV = FV(6581),
+ ... (470 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L142-L157` → after: `L536-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L536-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L536-L542) · [Before (L142-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L142-L157)

```diff
-     var AI = eI(6834),
-       XI = eI(6826);
- 
-     function aI(II) {
-       let {
-         children: LI,
-         showing: eI,
-         globallyUniqueKey: aI,
-         alwaysMountChildren: KI = !1,
-         doGameplayStartStopOnShow: SI = !0,
-         keepsMovement: fI = !1
-       } = II;
-       return (0, XI.d)(!0, eI, aI, fI), (0, AI.c)(SI, eI), eI || KI ? LI : null
-     }
-   },
-   7793: (II, LI, eI) => {
+     const kV = {
+       1: FV(9538),
+       2: FV(9547),
+       3: FV(9550)
+     }
+   },
+   7990: (VV, GV, FV) => {
```

#### 11. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L161-L162` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L546-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L546-L547) · [Before (L161-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L161-L162)

```diff
-     var AI = eI(73),
-       XI = eI(1309),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 12. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L164` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L549) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L164)

```diff
-       KI = eI(1336);
+       fV = FV(1444);
```

#### 13. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L192` → after: `L577-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L577-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L577-L593) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L192)

```diff
-   12858: (II, LI, eI) => {
+   9704: (VV, GV, FV) => {
+     function kV(VV) {
+       return Math.round(10 * VV) >= 1e3 ? 0 : Math.round(100 * VV) < 100 ? 2 : 1
+     }
+ 
+     function iV(VV) {
+       const {
+         earningsPerPlayer_total: GV,
+         earningsPerPlayer_superGems: FV,
+         earningsPerPlayer_memberCores: kV
+       } = VV;
+       return void 0 === GV || void 0 === FV || void 0 === kV ? null : {
+         total: GV,
+         superGems: FV,
+         memberCores: kV
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L199-L465` → after: `L596-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L596-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/143.js#L596-L607) · [Before (L199-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/143.js#L199-L465)

```diff
-       c: () => dI,
-       d: () => HI,
-       f: () => pI,
-       g: () => zI,
-       i: () => uI,
-       j: () => fI,
-       n: () => GI,
-       r: () => yI,
-       s: () => TI,
-       u: () => cI,
-       y: () => wI,
-       z: () => mI
-     });
-     var AI = eI(73),
-       XI = eI(4910),
-       aI = eI(4284),
- ... (251 more removed lines; see GitHub link above)
+       c: () => iV
+     })
+   },
+   7981: () => {},
+   9538: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   9547: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+   },
+   9550: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L4-L6)

```diff
-   38782: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       CreateCustomLobby: () => DI
+   7988: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => MV
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L8) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L8-L12)

```diff
-     var AI = eI(1533),
-       XI = (eI(38784), eI(6925)),
-       aI = eI(73),
-       KI = eI(2203),
-       SI = eI(1309),
+     var kV = FV(1414),
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L14-L35` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L10-L16) · [Before (L14-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L14-L35)

```diff
-       GI = eI(5136),
-       uI = eI(1374),
-       yI = eI(1451),
-       TI = eI(3015),
-       HI = eI(1853),
-       vI = eI(38787),
-       cI = eI(1438),
-       JI = eI(139),
-       BI = eI(1921),
-       hI = eI(26),
-       pI = eI(1860),
-       zI = eI(725),
-       dI = eI(7823),
-       CI = eI(146),
-       wI = eI(757),
-       mI = eI(424),
- ... (6 more removed lines; see GitHub link above)
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L40-L42` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L20) · [Before (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L40-L42)

```diff
-         gameNameWithVariation: OI,
-         close: MI,
-         initialDefaultGamemode: NI
+         game: GV
```

#### 5. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L44-L103` → after: `L22-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L22-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L22-L58) · [Before (L44-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L44-L103)

```diff
-       const {
-         t: ZI
-       } = (0, cI.C)(), jI = (0, BI.useNavigatePreserveSearch)(), [QI, iI] = (0, aI.useState)("Enter"), [VI, EI] = (0, aI.useState)(""), xI = aI.useRef(null), YI = null === (LI = CI.d[OI]) || void 0 === LI ? void 0 : LI.showWorldsInsteadOfCustomLobbies, rI = YI ? 1 : null === (eI  … [truncated]
-       NI || (NI = "classic_creative" === OI || "classic_creativeFlat" === OI ? "creative" : "classic" === OI ? "peaceful" : "survival");
-       const tI = {
-         baseOptions: {
-           gameNameWithVariation: YI ? "classic" : OI,
-           name: "",
-           visibility: "unlisted"
-         },
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
- ... (44 more removed lines; see GitHub link above)
+       const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
+         LV = void 0 !== MV.blurhash;
+       return (0, XV.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
+           loaderType: "Secondary"
+         }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
+           className: iV()("SchematicImage", dV.h, {
+             SchematicImageFadeIn: MV.fadeIn && !LV
+           }),
+           style: (0, dV.g)(MV),
+           children: (0, XV.jsx)(dV.d, {
+             image: MV
+           })
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L105-L113` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L60-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L60-L69) · [Before (L105-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L105-L113)

```diff
-       function LL(II, LI) {
-         PI({
-           ...gI,
-           worldOptions: {
-             ...gI.worldOptions,
-             [II]: LI
-           }
-         })
-       }
+     function XV(VV) {
+       return Array.isArray(VV) ? VV.map((VV => "object" === typeof VV && "style" in VV && VV.style ? {
+         ...VV,
+         style: {
+           ...VV.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : VV)) : VV
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L115-L185` → after: `L71-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L71-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L71-L89) · [Before (L115-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L115-L185)

```diff
-       function eL(II) {
-         PI({
-           ...gI,
-           mapOptions: {
-             ...gI.mapOptions,
-             ...II
-           }
-         })
-       }(0, aI.useEffect)((() => {
-         TI.e.getNewStarterName().then((II => {
-           PI((LI => "" !== LI.baseOptions.name ? LI : {
-             ...LI,
-             baseOptions: {
-               ...LI.baseOptions,
-               name: II
-             }
- ... (55 more removed lines; see GitHub link above)
+     function MV(VV) {
+       var GV, FV;
+       let {
+         title: iV,
+         buttonText: MV,
+         onClick: LV,
+         analyticsClick: jV,
+         touchPressOn: RV,
+         compact: eV = !1
+       } = VV;
+       return (0, dV.jsxs)(kV.e, {
+         level: 2,
+         className: lV()("ShopHyperOffer", {
+           Compact: eV
+         }),
+         "data-pad-focusable": !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L187-L191` → after: `L91-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L91-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L91-L94) · [Before (L187-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L187-L191)

```diff
-         XL = "Enter" !== QI,
-         aL = (0, nI.jsx)(dI.e, {
-           className: "NameInput",
-           label: "general:name",
-           disabled: "Enter" !== QI,
+         children: [(0, dV.jsx)(yV.c, {
+           className: "ShopHyperOfferLogo"
+         }), (0, dV.jsx)("div", {
+           className: "ShopHyperOfferTitle",
```

#### 9. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L193-L199` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L96) · [Before (L193-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L193-L199)

```diff
-             domRef: xI,
-             onValueChange: (II, LI) => {
-               const eI = (0, mI.cb)(II);
-               oI("name", eI), xI.current.value = eI
-             },
-             maxLength: mI.z,
-             defaultValue: gI.baseOptions.name
+             text: null !== (GV = XV(iV)) && void 0 !== GV ? GV : ""
```

#### 10. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L201-L448` → after: `L98-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L98-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L98-L101) · [Before (L201-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L201-L448)

```diff
-         });
-       return (0, nI.jsxs)("div", {
-         className: fI()("CreateCustomLobby", {
-           CreateCustomLobbySuccess: "Success" === QI,
-           AdvancedMode: RI
-         }),
-         children: [(0, nI.jsx)(lI.c, {
-           children: ZI(YI ? "homePage:createWorld" : "homePage:createCustomLobby")
-         }), "Success" === QI && (0, nI.jsxs)("div", {
-           className: "CreateCustomLobbySuccessOverlay",
-           children: [(0, nI.jsxs)("div", {
-             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
-             children: [(0, nI.jsx)(sI.d, {
-               name: "check"
-             }), (0, nI.jsx)(pI.b, {})]
-           }), (0, nI.jsx)("div", {
- ... (232 more removed lines; see GitHub link above)
+         }), !eV && void 0 !== MV && (0, dV.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, dV.jsx)(IV.c, {
+             text: null !== (FV = XV(MV)) && void 0 !== FV ? FV : ""
```

#### 11. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L491` → after: `L107-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L107-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L107-L213) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L491)

```diff
-   38799: (II, LI, eI) => {
+   7990: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => KV
+     });
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(1444);
+ 
+     function KV(VV) {
+       let {
+         columns: GV,
+         rows: FV,
+         getRowKey: iV,
+         renderRow: KV,
+         className: yV,
+ ... (91 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L495` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L217) · [Before (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L495)

```diff
-     var AI = eI(1309),
+     var kV = FV(1414),
```

#### 13. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L497-L499` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L219-L220) · [Before (L497-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L497-L499)

```diff
-       aI = eI(73),
-       KI = eI(6877),
-       SI = eI(1336);
+       lV = FV(42367),
+       fV = FV(1444);
```

#### 14. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L503` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L224-L225) · [Before (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L503)

```diff
-         locked: LI,
+         place: GV,
+         hidden: FV = !1,
```

#### 15. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L506-L512` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L228-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L228-L230) · [Before (L506-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L506-L512)

```diff
-       const AI = (0, aI.useRef)(null),
-         fI = (0, KI.g)(AI, "y");
-       return (0, SI.jsx)("div", {
-         ref: AI,
-         className: XI()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: fI.before,
-           CreateCustomLobbyBodyMoreBelow: fI.after
+       return "OverHotbar" !== GV ? (0, fV.jsx)("div", {
+         className: iV()("ClientGameCentreSlot", GV, {
+           Hidden: FV
```

#### 16. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L519` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L244) · [Before (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L519)

```diff
-   38787: (II, LI, eI) => {
+   65261: (VV, GV, FV) => {
```

#### 17. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L521-L522` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L246-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L246-L247) · [Before (L521-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L521-L522)

```diff
-       c: () => TI,
-       g: () => vI
+       e: () => fV,
+       i: () => yV
```

#### 18. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L524-L532` → after: `L249-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L249-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L249-L318) · [Before (L524-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L524-L532)

```diff
-     var AI = eI(73),
-       XI = eI(1736),
-       aI = eI(1438),
-       KI = eI(1864),
-       SI = eI(6332),
-       fI = eI(7815),
-       GI = eI(1533),
-       uI = eI(1559),
-       yI = eI(1336);
+     var kV = FV(65264),
+       iV = FV(45286),
+       lV = FV(27);
+     const fV = "clientGame:mapVote";
+     class KV {
+       constructor(VV, GV) {
+         this.wX = VV, this.api = GV, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = VV => {
+           this.unsent = !0, this.set({
+             hidden: !0,
+             pending: VV
+           }), this.flush()
+         }, this.addMap = (VV, GV) => {
+           this.api.sendMessageToServer(kV.e, {
+ ... (54 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L535-L541` → after: `L321-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L321-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L321-L388) · [Before (L535-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L535-L541)

```diff
-       let {
-         loading: LI,
-         schematics: eI,
-         onSchematicPicked: AI,
-         selectedSchematicIdList: XI = [],
-         disableAutoExport: fI
-       } = II;
+       return new KV((VV => {
+         lV.i.wX(fV, VV, !0)
+       }), VV)
+     }
+   },
+   65313: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => kG
+     });
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(65264),
+       KV = FV(42367),
+       yV = FV(1897),
+       IV = FV(39262),
+ ... (52 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L544-L568` → after: `L391-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L391-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L391-L458) · [Before (L544-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L544-L568)

```diff
-       } = (0, aI.C)();
-       return (0, yI.jsxs)("div", {
-         className: "SchematicList",
-         children: [LI && (0, yI.jsx)(KI.e, {}), !LI && 0 === eI.length && (0, yI.jsx)("div", {
-           className: "NoSchematicsText",
-           children: GI("worldBuilder:noSavedSchematic")
-         }), !LI && eI.map((II => (0, yI.jsx)(SI.e, {
-           source: {
-             type: "schematic",
-             schematic: II
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
-             AI(II)
-           },
- ... (9 more removed lines; see GitHub link above)
+       } = (0, AV.D)(), [KV, yV] = (0, kV.useState)(!1), [IV, dV] = (0, kV.useState)(!1), XV = iV && "open" === (null === VV || void 0 === VV ? void 0 : VV[0]) ? VV[1] : null, MV = iV && "pending" === (null === VV || void 0 === VV ? void 0 : VV[0]);
+       (0, kV.useEffect)((() => {
+         if (!iV) return;
+         GV.showAddMap(!0);
+         const VV = setInterval((() => {
+           GV.showAddMap(!0)
+         }), vV);
+         return () => {
+           clearInterval(VV), GV.showAddMap(!1)
+         }
+       }), [iV, GV]), (0, kV.useEffect)((() => {
+         if (!IV) return;
+         const VV = setTimeout((() => {
+           dV(!1)
+         }), DV.b);
+         return () => {
+ ... (52 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L573-L575` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L463-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L463-L464) · [Before (L573-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L573-L575)

```diff
-         ownedSchematics: LI,
-         currentWorldSchematicId: eI,
-         onClose: XI
+         name: GV,
+         src: FV
```

#### 22. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L579` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L468) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L579)

```diff
-       } = (0, aI.C)(), [SI, HI] = (0, AI.useState)(null);
+       } = (0, AV.D)();
```

#### 23. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L581-L613` → after: `L470-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L470-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L470-L479) · [Before (L581-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L581-L613)

```diff
-         className: "SchematicListWindow",
-         children: [null === SI && (0, yI.jsxs)(yI.Fragment, {
-           children: [(0, yI.jsx)(uI.c, {
-             role: "heading",
-             "aria-level": 1,
-             children: KI("worldBuilder:schematicList")
-           }), (0, yI.jsxs)("div", {
-             className: "SchematicPopupBody",
-             children: [(0, yI.jsx)("h2", {
-               className: "SchematicPopupSubtitle",
-               children: KI("worldBuilder:clickSchematicForOptions")
-             }), (0, yI.jsx)(GI.b, {
-               level: 2,
-               className: "SchematicPopupSchematicListContainer",
-               children: (0, yI.jsx)(TI, {
-                 loading: !1,
- ... (17 more removed lines; see GitHub link above)
+         className: "MapAddConfirmCard",
+         children: [(0, WV.jsx)("img", {
+           alt: "",
+           src: FV
+         }), (0, WV.jsx)("div", {
+           className: "MapAddConfirmName",
+           children: GV
+         }), (0, WV.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: kV("mapPick:confirmText")
```

#### 24. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L620-L622` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L486) · [Before (L620-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L620-L622)

```diff
-         ownedSchematics: LI,
-         currentWorldSchematicId: eI,
-         onClose: AI
+         price: GV
```

#### 25. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L624-L632` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L488-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L488-L490) · [Before (L624-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L624-L632)

```diff
-       XI.NotificationProvider.showCustomPopup({
-         body: II => (0, yI.jsx)(HI, {
-           ownedSchematics: LI,
-           currentWorldSchematicId: eI,
-           onClose: II
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: AI,
-         unlockPointerKey: "schematicListPopup"
+       return (0, WV.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, WV.jsx)(JV.l, {}), GV]
```

#### 26. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L652` → after: `L496-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L496-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L496-L498) · [Before (L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L652)

```diff
-         game: LI
+         adding: GV,
+         price: FV,
+         onOpen: kV
```
