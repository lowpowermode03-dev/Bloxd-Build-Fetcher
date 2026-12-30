# Changed — Bundle Modifications Report (Part 123 / 142)

- **Updated at**: `2026-12-31T04:02 JST`
- **Part**: `123 / 142` (**389** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 122](part-122.md) · [Part 124 →](part-124.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (f61kqq.249dffbe → 1snwdh.321deb68 · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (201 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29)

```diff
-         const xm = (0, am.f)(mm.userAgent);
+         const ED = (0, cD.e)(DD.userAgent);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53)

```diff
-           why: `the user agent says ${Om}, frozen from iOS 26`
+           why: `the user agent says ${kD}, frozen from iOS 26`
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L72-L74` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74) · [Before (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74)

```diff
-       if ("none" === xm.source) return xm.why ? `? (${xm.why})` : "?";
-       const Qm = "client_hints" === xm.source && "windows" === mm.os ? `${Ym(xm.version)}, ` : "";
-       return `${xm.version} (${Qm}${Om[xm.source]})`
+       if ("none" === ED.source) return ED.why ? `? (${ED.why})` : "?";
+       const aD = "client_hints" === ED.source && "windows" === DD.os ? `${nD(ED.version)}, ` : "";
+       return `${ED.version} (${aD}${kD[ED.source]})`
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84)

```diff
-       return (null !== (xm = mm.fullVersionList) && void 0 !== xm ? xm : []).filter((mm => {
+       return (null !== (ED = DD.fullVersionList) && void 0 !== ED ? ED : []).filter((DD => {
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101)

```diff
-         }))) && void 0 !== xm ? xm : Qm[0];
-       return null !== am && void 0 !== am ? am : null
+         }))) && void 0 !== ED ? ED : aD[0];
+       return null !== cD && void 0 !== cD ? cD : null
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110)

```diff
-         return `${xm} ${Qm}`
+         return `${ED} ${aD}`
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112)

```diff
-       return `${mm.platform} ${mm.platformVersion||"?"}, ${xm.join(", ")||"?"}, ${mm.architecture||"?"} ${mm.bitness||"?"}-bit, model ${mm.model||"?"}, mobile ${mm.mobile}`
+       return `${DD.platform} ${DD.platformVersion||"?"}, ${ED.join(", ")||"?"}, ${DD.architecture||"?"} ${DD.bitness||"?"}-bit, model ${DD.model||"?"}, mobile ${DD.mobile}`
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115)

```diff
-   43298: (mm, xm, Qm) => {
+   43630: (DD, ED, aD) => {
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L119-L121` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121) · [Before (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121)

```diff
-     var am = Qm(6388),
-       Xm = Qm(43304),
-       Om = Qm(43283);
+     var cD = aD(6374),
+       mD = aD(43639),
+       kD = aD(43623);
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L155-L156` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156)

```diff
-       let Qm = Dm(`?${xm}`).slice(1);
-       return Qm === xm && (Qm = Vm(xm)), Qm === xm ? mm : encodeURIComponent(Qm)
+       let aD = jD(`?${ED}`).slice(1);
+       return aD === ED && (aD = FD(ED)), aD === ED ? DD : encodeURIComponent(aD)
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L162-L164` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164) · [Before (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164)

```diff
-         const Om = (null !== (Xm = bm(Qm)) && void 0 !== Xm ? Xm : Qm).toLowerCase();
-         if (gm.has(Om)) return `${xm}${Qm}=${cm}`;
-         if (Ym.has(Om) && "" !== am) return `${xm}${Qm}=<masked>`;
+         const kD = (null !== (mD = CD(aD)) && void 0 !== mD ? mD : aD).toLowerCase();
+         if (vD.has(kD)) return `${ED}${aD}=${sD}`;
+         if (nD.has(kD) && "" !== cD) return `${ED}${aD}=<masked>`;
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167) · [Before (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167)

```diff
-         return nm === am ? mm : `${xm}${Qm}=${nm}`
-       })).replace(ym, `$1${cm}`) : mm
+         return TD === cD ? DD : `${ED}${aD}=${TD}`
+       })).replace(uD, `$1${sD}`) : DD
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176)

```diff
-       return Fm.test(mm) ? cm : Dm(mm)
+       return SD.test(DD) ? sD : jD(DD)
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200)

```diff
-               Qm && "object" === typeof Qm && (xm.type === am.d.Plugin && "string" === typeof mm.plugin && mm.plugin.includes("console") ? Am(Qm) : Jm(Qm))
+               aD && "object" === typeof aD && (ED.type === cD.c.Plugin && "string" === typeof DD.plugin && DD.plugin.includes("console") ? wD(aD) : WD(aD))
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213)

```diff
-       return "style" === am ? xm.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Tm.has(am) && "A" !== Qm.tagName ? Pm(mm, xm) : km.has(am) || om.has(am) || am.startsWith("data-pad-") && !Sm.has(am) ? xm : xm.replace(/\S/g, "*")
+       return "style" === cD ? ED.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : GD.has(cD) && "A" !== aD.tagName ? eD(DD, ED) : AD.has(cD) || PD.has(cD) || cD.startsWith("data-pad-") && !ND.has(cD) ? ED : ED.replace(/\S/g, "*")
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225) · [Before (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225)

```diff
-       const [Qm = "", ...am] = xm.pathname.split("/").slice(1), Xm = `/${Qm}${am.some((mm=>""!==mm))?"/*":""}`;
-       return mm.startsWith("/") ? Xm : `${xm.origin}${Xm}`
+       const [aD = "", ...cD] = ED.pathname.split("/").slice(1), mD = `/${aD}${cD.some((DD=>""!==DD))?"/*":""}`;
+       return DD.startsWith("/") ? mD : `${ED.origin}${mD}`
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240)

```diff
-       }(mm.properties.$snapshot_data), fm(mm.properties), "$screen" === mm.event && String(mm.properties.$screen_name).startsWith("custom: ") && (mm.properties.$screen_name = `custom: ${String(mm.properties.game_analytics_id)}`), fm(mm.properties.$set), fm(mm.properties.$set_once … [truncated]
+       }(DD.properties.$snapshot_data), rD(DD.properties), "$screen" === DD.event && String(DD.properties.$screen_name).startsWith("custom: ") && (DD.properties.$screen_name = `custom: ${String(DD.properties.game_analytics_id)}`), rD(DD.properties.$set), rD(DD.properties.$set_once … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242)

```diff
-     const Um = am.i.map((mm => `.${mm}`)).join(", "),
+     const BD = cD.i.map((DD => `.${DD}`)).join(", "),
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265)

```diff
-       return null !== xm && void 0 !== xm && xm.closest(Um) && !xm.closest(Nm) ? mm : mm.replace(/\S/g, "*")
+       return null !== ED && void 0 !== ED && ED.closest(BD) && !ED.closest(JD) ? DD : DD.replace(/\S/g, "*")
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275)

```diff
-             maskTextFn: mm.showsChat ? lm : null,
+             maskTextFn: DD.showsChat ? iD : null,
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283) · [Before (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283)

```diff
-             blockSelector: [...pm, (xm = mm.ownOrigins, `img[src^="http"]${xm.map((mm=>`:not([src^="${mm}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: mm.showsChat ? Nm : `${Nm}, ${Um}`,
+             blockSelector: [...xD, (ED = DD.ownOrigins, `img[src^="http"]${ED.map((DD=>`:not([src^="${DD}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: DD.showsChat ? JD : `${JD}, ${BD}`,
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285)

```diff
-             maskInputFn: mm.showsInputs ? Em : null
+             maskInputFn: DD.showsInputs ? oD : null
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L360-L373` → after: `L360-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L360-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373) · [Before (L360-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373)

```diff
-     var Wm = Qm(6446),
-       jm = Qm(7504),
-       qm = Qm(7520),
-       zm = Qm(936),
-       Lm = Qm(941),
-       Cm = Qm(6434),
-       Rm = Qm(2345),
-       Hm = Qm(14150),
-       mx = Qm(14148),
-       xx = Qm(89),
-       Qx = Qm(950),
-       ax = Qm(1055),
-       Xx = Qm(954),
-       Ox = Qm(7528);
+     var lD = aD(6455),
+       hD = aD(7570),
+       YD = aD(7581),
+       UD = aD(918),
+       pD = aD(925),
+       gD = aD(6435),
+       ZD = aD(2388),
+       OD = aD(14290),
+       dD = aD(14287),
+       DE = aD(104),
+       EE = aD(938),
+       aE = aD(1062),
+       cE = aD(944),
+       mE = aD(7599);
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L383) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L383)

```diff
-       const xm = (0, Qx.c)();
+       const ED = (0, EE.d)();
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387) · [Before (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387)

```diff
-         ["display_gamut", null !== (mm = ["rec2020", "p3"].find((mm => matchMedia(`(color-gamut: ${mm})`).matches))) && void 0 !== mm ? mm : "srgb"],
+         ["display_gamut", null !== (DD = ["rec2020", "p3"].find((DD => matchMedia(`(color-gamut: ${DD})`).matches))) && void 0 !== DD ? DD : "srgb"],
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L398-L400` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400) · [Before (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400)

```diff
-         ["gpu_family", (0, Lm.y)()],
-         ["gpu_class", (0, zm.u)(mm)],
-         ["gpu_model", (0, Lm.C)()]
+         ["gpu_family", (0, pD.t)()],
+         ["gpu_class", (0, UD.r)(DD)],
+         ["gpu_model", (0, pD.w)()]
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405) · [Before (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405)

```diff
-       return void 0 !== mm && gx.test(mm) ? mm : null
+       return void 0 !== DD && TE.test(DD) ? DD : null
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412)

```diff
-         Promise.all([(0, mx.d)(), (0, Ox.p)()]).then((mm => {
+         Promise.all([(0, dD.e)(), (0, mE.v)()]).then((DD => {
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418) · [Before (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418)

```diff
-               Om = null === mm ? null : (0, Hm.b)(mm),
+               kD = null === DD ? null : (0, OD.c)(DD),
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L424-L425` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425) · [Before (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425)

```diff
-                 appIosVersion: ax.n,
-                 hintsPlatformVersion: null !== Xm && void 0 !== Xm ? Xm : void 0
+                 appIosVersion: aE.o,
+                 hintsPlatformVersion: null !== mD && void 0 !== mD ? mD : void 0
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L429-L430` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L429-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430) · [Before (L429-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430)

```diff
-               ["android_model", (0, Ox.e)()],
-               ["cpu_architecture", (0, Ox.k)()],
+               ["android_model", (0, mE.f)()],
+               ["cpu_architecture", (0, mE.n)()],
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L432-L434` → after: `L432-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L432-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L434) · [Before (L432-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L434)

```diff
-               ["browser_full_version", null !== Om && null !== nm ? `${Om.brand.slice(0,40)} ${nm}` : null],
-               ["real_os_version", null !== (xm = null === Ym || void 0 === Ym ? void 0 : Ym.version) && void 0 !== xm ? xm : null],
-               ["real_os_version_source", null !== (Qm = null === Ym || void 0 === Ym ? void 0 : Ym.source) && void 0 !== Qm ? Qm : null],
+               ["browser_full_version", null !== kD && null !== TD ? `${kD.brand.slice(0,40)} ${TD}` : null],
+               ["real_os_version", null !== (ED = null === nD || void 0 === nD ? void 0 : nD.version) && void 0 !== ED ? ED : null],
+               ["real_os_version_source", null !== (aD = null === nD || void 0 === nD ? void 0 : nD.source) && void 0 !== aD ? aD : null],
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441)

```diff
-             const Qm = null !== (mm = null === (xm = Rm.appBridge.appHello) || void 0 === xm ? void 0 : xm.build) && void 0 !== mm ? mm : "";
+             const aD = null !== (DD = null === (ED = ZD.appBridge.appHello) || void 0 === ED ? void 0 : ED.build) && void 0 !== DD ? DD : "";
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L444) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L444)

```diff
-               ["app_build", nx.test(Qm) ? Qm : null]
+               ["app_build", kE.test(aD) ? aD : null]
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447)

```diff
-         })), (0, Cm.r)((mm => {
+         })), (0, gD.k)((DD => {
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452)

```diff
-         const xm = (0, Wm.j)(mm, "vv");
+         const ED = (0, lD.h)(DD, "vs");
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457)

```diff
-           ["refresh_hz_band", (0, qm.j)(Qm)]
+           ["refresh_hz_band", (0, YD.g)(aD)]
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L464-L465` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465) · [Before (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465)

```diff
-     var ex = Qm(451),
-       Fx = Qm(822);
+     var yE = aD(436),
+       SE = aD(806);
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491)

```diff
-         panel_entry_reason: null !== (xm = Qm.recording_reason) && void 0 !== xm ? xm : "unknown",
+         panel_entry_reason: null !== (ED = aD.recording_reason) && void 0 !== ED ? ED : "unknown",
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509)

```diff
-       for (const [am, Xm] of Object.entries(xm)) Qm[`${mm}${am}`] = Xm;
+       for (const [cD, mD] of Object.entries(ED)) aD[`${DD}${cD}`] = mD;
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L512-L513` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513) · [Before (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513)

```diff
-     var Px = Qm(1189),
-       tx = Qm(7963);
+     var eE = aD(1254),
+       bE = aD(7969);
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525)

```diff
-           suppressed: null !== (am = null === (Xm = Qm) || void 0 === Xm ? void 0 : Xm.suppressed) && void 0 !== am ? am : 0
+           suppressed: null !== (cD = null === (mD = aD) || void 0 === mD ? void 0 : mD.suppressed) && void 0 !== cD ? cD : 0
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545)

```diff
-       return am.pathname = `${am.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(xm)}`, am.searchParams.set("timestamp", String(Math.round(Qm - 5e3))), am.toString()
+       return cD.pathname = `${cD.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(ED)}`, cD.searchParams.set("timestamp", String(Math.round(aD - 5e3))), cD.toString()
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560) · [Before (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560)

```diff
-           error_fingerprint: null !== (Xm = xm.fingerprint) && void 0 !== Xm ? Xm : null,
+           error_fingerprint: null !== (mD = ED.fingerprint) && void 0 !== mD ? mD : null,
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606)

```diff
-           this.unboundKeyPresses.set(Qm, (null !== (xm = this.unboundKeyPresses.get(Qm)) && void 0 !== xm ? xm : 0) + am)
+           this.unboundKeyPresses.set(aD, (null !== (ED = this.unboundKeyPresses.get(aD)) && void 0 !== ED ? ED : 0) + cD)
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618) · [Before (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618)

```diff
-             first_game: null !== (mm = this.gamesJoined[0]) && void 0 !== mm ? mm : "",
+             first_game: null !== (DD = this.gamesJoined[0]) && void 0 !== DD ? DD : "",
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L653-L654` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L653-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L654) · [Before (L653-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L654)

```diff
-         const Qm = null !== (xm = this.firstGame.leftAtMs) && void 0 !== xm ? xm : mm;
-         return null !== Qm && Qm - this.firstGame.joinedAtMs < am.s
+         const aD = null !== (ED = this.firstGame.leftAtMs) && void 0 !== ED ? ED : DD;
+         return null !== aD && aD - this.firstGame.joinedAtMs < cD.v
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L658-L673` → after: `L658-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L658-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L658-L673) · [Before (L658-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L658-L673)

```diff
-       Tx = Qm(463),
-       rx = Qm(135),
-       dx = Qm(1319),
-       sx = Qm(127),
-       Gx = Qm(16),
-       fx = Qm(2695),
-       hx = Qm(1753),
-       Ux = Qm(23),
-       Nx = Qm(1747),
-       wx = Qm(1588),
-       Ix = Qm(1999),
-       Ex = Qm(3161),
-       Bx = Qm(2162),
-       px = Qm(43262),
-       lx = Qm(43254),
-       Mx = Qm(1670);
+       GE = aD(453),
+       tE = aD(148),
+       KE = aD(1366),
+       HE = aD(144),
+       QE = aD(25),
+       rE = aD(2772),
+       qE = aD(1819),
+       BE = aD(28),
+       JE = aD(1815),
+       RE = aD(1656),
+       XE = aD(2069),
+       oE = aD(3205),
+       LE = aD(2238),
+       xE = aD(43598),
+       iE = aD(43591),
+       zE = aD(1723);
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687)

```diff
-             this.captureError("error", mm.message, mm.filename ? `${mm.filename}:${mm.lineno}:${mm.colno}` : null, xm instanceof Error ? xm.name : null, (0, lx.b)(mm))
+             this.captureError("error", DD.message, DD.filename ? `${DD.filename}:${DD.lineno}:${DD.colno}` : null, ED instanceof Error ? ED.name : null, (0, iE.d)(DD))
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L690-L691` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690-L691) · [Before (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690-L691)

```diff
-             this.captureError("unhandled_rejection", xm instanceof Error ? xm.message : String(xm), null, xm instanceof Error ? xm.name : null, (0, lx.b)(mm))
-           })), Ux.k.subscribe("unrecoverableError", (mm => {
+             this.captureError("unhandled_rejection", ED instanceof Error ? ED.message : String(ED), null, ED instanceof Error ? ED.name : null, (0, iE.d)(DD))
+           })), BE.l.subscribe("unrecoverableError", (DD => {
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702) · [Before (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702)

```diff
-                   nm = !(null !== am && xm.startTime - am.endMs < 50) || xm.duration >= 3 * (null !== (Qm = null === (Xm = am) || void 0 === Xm ? void 0 : Xm.durationMs) && void 0 !== Qm ? Qm : 0);
+                   TD = !(null !== cD && ED.startTime - cD.endMs < 50) || ED.duration >= 3 * (null !== (aD = null === (mD = cD) || void 0 === mD ? void 0 : mD.durationMs) && void 0 !== aD ? aD : 0);
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708)

```diff
-                   mainThreadMs: (0, Mx.l)(xm)
+                   mainThreadMs: (0, zE.m)(ED)
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721) · [Before (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721)

```diff
-         const xm = (0, wx.vb)().gameRender();
+         const ED = (0, RE.zb)().gameRender();
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729)

```diff
-         const Qm = null !== (mm = xm.contextEvents) && void 0 !== mm ? mm : xm.canvas;
+         const aD = null !== (DD = ED.contextEvents) && void 0 !== DD ? DD : ED.canvas;
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739) · [Before (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739)

```diff
-         const gm = this.errorThrottle.allow(`${mm}:${nm}`, Date.now());
+         const vD = this.errorThrottle.allow(`${DD}:${TD}`, Date.now());
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L744) · [Before (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L744)

```diff
-         }), this.replay.addReplayMarker(am.r.error, {
+         }), this.replay.addReplayMarker(cD.t.error, {
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756) · [Before (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756)

```diff
-         (0, Bx.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(xm));
+         (0, LE.t)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(ED));
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759) · [Before (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759)

```diff
-           yv: Math.round(xm),
+           ys: Math.round(ED),
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L766-L768` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768) · [Before (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768)

```diff
-     var Wx = Qm(10295),
-       jx = Qm(454),
-       qx = Qm(1361);
+     var lE = aD(10390),
+       hE = aD(442),
+       YE = aD(1415);
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841) · [Before (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841)

```diff
-         xm - (null !== Qm && void 0 !== Qm ? Qm : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && am && Xm && Om && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         ED - (null !== aD && void 0 !== aD ? aD : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && cD && mD && kD && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856) · [Before (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856)

```diff
-     const Hx = Wx.g.indexOf("first_input"),
-       mQ = Wx.g.indexOf("first_move"),
+     const OE = lE.i.indexOf("first_input"),
+       dE = lE.i.indexOf("first_move"),
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L876) · [Before (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L876)

```diff
-         this.reachStep("page_loaded"), Ux.k.subscribe("sessionReplayStayOpened", (mm => {
+         this.reachStep("page_loaded"), BE.l.subscribe("sessionReplayStayOpened", (DD => {
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878) · [Before (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878)

```diff
-         })), Ux.k.subscribe("pointerLockUpdate", (mm => {
+         })), BE.l.subscribe("pointerLockUpdate", (DD => {
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L880) · [Before (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L880)

```diff
-         })), Ux.k.subscribe("localBlockMined", (() => {
+         })), BE.l.subscribe("localBlockMined", (() => {
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L882) · [Before (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L882)

```diff
-         })), Ux.k.subscribe("blockChangeRefused", (() => {
+         })), BE.l.subscribe("blockChangeRefused", (() => {
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884) · [Before (L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884)

```diff
-         })), Ux.k.subscribe("controlsTutorialShown", (mm => {
+         })), BE.l.subscribe("controlsTutorialShown", (DD => {
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L886` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L886) · [Before (L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L886)

```diff
-         })), Ux.k.subscribe("showShopTouchTutorial", (() => {
+         })), BE.l.subscribe("showShopTouchTutorial", (() => {
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L888) · [Before (L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L888)

```diff
-         })), Ux.k.subscribe("appManagerUpdated|menuStack", (mm => {
+         })), BE.l.subscribe("appManagerUpdated|menuStack", (DD => {
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892) · [Before (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892)

```diff
-         })), null === (mm = (0, px.b)()) || void 0 === mm || mm.onUnboundKey((() => {
+         })), null === (DD = (0, xE.d)()) || void 0 === DD || DD.onUnboundKey((() => {
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908) · [Before (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908)

```diff
-           ladder: new zx(Wx.g, "first_move"),
+           ladder: new UE(lE.i, "first_move"),
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931) · [Before (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931)

```diff
-           lastInputAtMs: Math.max(null !== (mm = this.quitContext.getLastInputAtMs()) && void 0 !== mm ? mm : 0, null !== (xm = null === (Qm = this.currentStay) || void 0 === Qm ? void 0 : Qm.playableAtMs) && void 0 !== xm ? xm : 0),
+           lastInputAtMs: Math.max(null !== (DD = this.quitContext.getLastInputAtMs()) && void 0 !== DD ? DD : 0, null !== (ED = null === (aD = this.currentStay) || void 0 === aD ? void 0 : aD.playableAtMs) && void 0 !== ED ? ED : 0),
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954) · [Before (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954)

```diff
-         const Qm = (0, qx.M)(mm);
+         const aD = (0, YE.O)(DD);
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L957-L958` → after: `L957-L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L957-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958) · [Before (L957-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958)

```diff
-         const am = "pause" === Qm.kind || Qm.page === jx.r.SETTINGS;
-         this.menuOpened("pause" === Qm.kind ? "pause" : Qm.page, am ? "first_settings_open" : null), am && !(0, qx.j)(xm) && null !== this.currentStay && this.noteFrustration("menu_toggling")
+         const cD = "pause" === aD.kind || aD.page === hE.p.SETTINGS;
+         this.menuOpened("pause" === aD.kind ? "pause" : aD.page, cD ? "first_settings_open" : null), cD && !(0, YE.d)(ED) && null !== this.currentStay && this.noteFrustration("menu_toggling")
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964) · [Before (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964)

```diff
-         const xm = `controls_tutorial_${mm}`;
+         const ED = `controls_tutorial_${DD}`;
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L973) · [Before (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L973)

```diff
-         null !== mm && mm.unboundKeyPresses < Wx.i && (mm.unboundKeyPresses++, this.deps.publishStayProgress({
+         null !== DD && DD.unboundKeyPresses < lE.j && (DD.unboundKeyPresses++, this.deps.publishStayProgress({
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993) · [Before (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993)

```diff
-           furthest_step: null !== (mm = this.ladder.furthest) && void 0 !== mm ? mm : "",
+           furthest_step: null !== (DD = this.ladder.furthest) && void 0 !== DD ? DD : "",
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L998) · [Before (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L998)

```diff
-         null !== this.ladder.reach(mm) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(am.r.step, {
+         null !== this.ladder.reach(DD) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(cD.t.step, {
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006) · [Before (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006)

```diff
-           furthestStep: null !== (Qm = xm.ladder.furthest) && void 0 !== Qm ? Qm : void 0,
+           furthestStep: null !== (aD = ED.ladder.furthest) && void 0 !== aD ? aD : void 0,
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032) · [Before (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032)

```diff
-           am = null !== (mm = null === (xm = this.currentStay) || void 0 === xm ? void 0 : xm.playableAtMs) && void 0 !== mm ? mm : null;
+           cD = null !== (DD = null === (ED = this.currentStay) || void 0 === ED ? void 0 : ED.playableAtMs) && void 0 !== DD ? DD : null;
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1039-L1040` → after: `L1039-L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1039-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040) · [Before (L1039-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040)

```diff
-         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(am.r.frustration, {
-           signal: Wx.f.indexOf(mm)
+         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(cD.t.frustration, {
+           signal: lE.h.indexOf(DD)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (mm = null === (xm = this.currentStay) || void 0 === xm ? void 0 : xm.ladder.furthestStepIndex) && void 0 !== mm ? mm : 1 / 0) < mQ) {
+         if (0 === this.moveSubscriptions.length && (null !== (DD = null === (ED = this.currentStay) || void 0 === ED ? void 0 : ED.ladder.furthestStepIndex) && void 0 !== DD ? DD : 1 / 0) < dE) {
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1056) · [Before (L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1056)

```diff
-           this.moveSubscriptions = [Ux.k.subscribe("usedKeyboard", mm), Ux.k.subscribe("stickMoved", mm)]
+           this.moveSubscriptions = [BE.l.subscribe("usedKeyboard", DD), BE.l.subscribe("stickMoved", DD)]
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1060` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1060) · [Before (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1060)

```diff
-         for (const mm of this.moveSubscriptions) Ux.k.unsubscribe(mm);
+         for (const DD of this.moveSubscriptions) BE.l.unsubscribe(DD);
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069) · [Before (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069)

```diff
-       return null !== (xm = XQ.find((xm => mm.includes(xm)))) && void 0 !== xm ? xm : "none"
+       return null !== (ED = ca.find((ED => DD.includes(ED)))) && void 0 !== ED ? ED : "none"
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123) · [Before (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123)

```diff
-             return nQ(xm.lastHitchAtMs, mm.nowMs, 15e3) && Xm.push("quit_after_hitch"), nQ(xm.lastDeathAtMs, mm.nowMs, 15e3) && Xm.push("quit_after_death"), mm.loading ? Xm.push("quit_during_load") : "page" !== mm.quitFrom || mm.inGame && !mm.menuOpen || Xm.push("quit_in_menu"),  … [truncated]
+             return ka(ED.lastHitchAtMs, DD.nowMs, 15e3) && mD.push("quit_after_hitch"), ka(ED.lastDeathAtMs, DD.nowMs, 15e3) && mD.push("quit_after_death"), DD.loading ? mD.push("quit_during_load") : "page" !== DD.quitFrom || DD.inGame && !DD.menuOpen || mD.push("quit_in_menu"),  … [truncated]
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127) · [Before (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127)

```diff
-             return nQ(xm.lastDeathAtMs, mm, 1e4) || nQ(null !== (Qm = xm.lastErrorAtMs) && void 0 !== Qm ? Qm : null, mm, 1e4)
+             return ka(ED.lastDeathAtMs, DD, 1e4) || ka(null !== (aD = ED.lastErrorAtMs) && void 0 !== aD ? aD : null, DD, 1e4)
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1138-L1139` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139) · [Before (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139)

```diff
-         xm.includes("quit_during_load") && (am.last_load_step = null !== (Xm = this.lastLoadStep) && void 0 !== Xm ? Xm : "none");
-         null !== mm.gameName && (am.game_name_with_variation = mm.gameName, am.game_name = (0, rx.qb)(mm.gameName));
+         ED.includes("quit_during_load") && (cD.last_load_step = null !== (mD = this.lastLoadStep) && void 0 !== mD ? mD : "none");
+         null !== DD.gameName && (cD.game_name_with_variation = DD.gameName, cD.game_name = (0, tE.Gb)(DD.gameName));
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248) · [Before (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248)

```diff
-     var vQ = Qm(10308);
+     var na = aD(10402);
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1263-L1264` → after: `L1263-L1264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1263-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264) · [Before (L1263-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264)

```diff
-             in_game: "inGame" === Gx.e.get("gameState"),
-             menu_open: (0, Bx.s)(),
+             in_game: "inGame" === QE.d.get("gameState"),
+             menu_open: (0, LE.t)(),
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1267) · [Before (L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1267)

```diff
-         })), Ux.k.subscribe("leaveGame", (() => {
+         })), BE.l.subscribe("leaveGame", (() => {
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1277-L1278` → after: `L1277-L1278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278) · [Before (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278)

```diff
-         const Xm = null !== (xm = (0, vQ.f)(mm)) && void 0 !== xm ? xm : mm;
-         this.counts.set(Xm, (null !== (Qm = this.counts.get(Xm)) && void 0 !== Qm ? Qm : 0) + 1), this.timer ??= setTimeout((() => {
+         const mD = null !== (ED = (0, na.e)(DD)) && void 0 !== ED ? ED : DD;
+         this.counts.set(mD, (null !== (aD = this.counts.get(mD)) && void 0 !== aD ? aD : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296) · [Before (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296)

```diff
-           game_name: null === this.game ? null : (0, rx.qb)(this.game),
+           game_name: null === this.game ? null : (0, tE.Gb)(this.game),
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302) · [Before (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302)

```diff
-     var KQ = Qm(433);
+     var Ia = aD(412);
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306) · [Before (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306)

```diff
-       return null !== (xm = null === (Qm = KQ.k[mm]) || void 0 === Qm ? void 0 : Qm.toLowerCase()) && void 0 !== xm ? xm : String(mm)
+       return null !== (ED = null === (aD = Ia.p[DD]) || void 0 === aD ? void 0 : aD.toLowerCase()) && void 0 !== ED ? ED : String(DD)
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1351` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351) · [Before (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351)

```diff
-     var FQ = Qm(765);
+     var Sa = aD(759);
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391) · [Before (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391)

```diff
-         const mm = (0, FQ.c)();
+         const DD = (0, Sa.d)();
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472) · [Before (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472)

```diff
-             load_ms: Math.round(null !== (mm = null === (xm = uQ()) || void 0 === xm ? void 0 : xm.loadEventStart) && void 0 !== mm ? mm : performance.now())
+             load_ms: Math.round(null !== (DD = null === (ED = Va()) || void 0 === ED ? void 0 : ED.loadEventStart) && void 0 !== DD ? DD : performance.now())
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1482` → after: `L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1482) · [Before (L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1482)

```diff
-         this.replay = mm, this.quitContext = xm, this.settings = Gx.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
+         this.replay = DD, this.quitContext = ED, this.settings = QE.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1485` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485) · [Before (L1485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485)

```diff
-         Ux.k.subscribe("purchaseStarted", (mm => {
+         BE.l.subscribe("purchaseStarted", (DD => {
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1492) · [Before (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1492)

```diff
-         })), Ux.k.subscribe("purchaseEnded", (mm => {
+         })), BE.l.subscribe("purchaseEnded", (DD => {
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1499) · [Before (L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1499)

```diff
-         })), Ux.k.subscribe("adRequested", (mm => {
+         })), BE.l.subscribe("adRequested", (DD => {
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1509` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1509) · [Before (L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1509)

```diff
-         })), Ux.k.subscribe("appManagerUpdated|soundOnFromAd", (mm => {
+         })), BE.l.subscribe("appManagerUpdated|soundOnFromAd", (DD => {
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1511-L1512` → after: `L1511-L1512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1511-L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512) · [Before (L1511-L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512)

```diff
-         })), Ux.k.subscribe("appManagerUpdated|clientEscMenuOptions", (mm => {
-           Gx.e.isApplyingDefaults ? this.settings = mm : this.onSettingsChanged(mm)
+         })), BE.l.subscribe("appManagerUpdated|clientEscMenuOptions", (DD => {
+           QE.d.isApplyingDefaults ? this.settings = DD : this.onSettingsChanged(DD)
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1520-L1521` → after: `L1520-L1521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1520-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521) · [Before (L1520-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521)

```diff
-           ad_kind: null !== (mm = null === am || void 0 === am ? void 0 : am.adKind) && void 0 !== mm ? mm : "unknown",
-           provider: null !== (xm = null === am || void 0 === am ? void 0 : am.provider) && void 0 !== xm ? xm : null,
+           ad_kind: null !== (DD = null === cD || void 0 === cD ? void 0 : cD.adKind) && void 0 !== DD ? DD : "unknown",
+           provider: null !== (ED = null === cD || void 0 === cD ? void 0 : cD.provider) && void 0 !== ED ? ED : null,
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1538` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1538) · [Before (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1538)

```diff
-           in_game: "inGame" === Gx.e.get("gameState")
+           in_game: "inGame" === QE.d.get("gameState")
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1556-L1557` → after: `L1556-L1557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1556-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557) · [Before (L1556-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557)

```diff
-       switch ((0, Sx.i)(mm)) {
-         case Tx.b.DISCORD_GUILD:
+       switch ((0, NE.n)(DD)) {
+         case GE.c.DISCORD_GUILD:
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559) · [Before (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559)

```diff
-         case Tx.b.DISCORD_DM:
+         case GE.c.DISCORD_DM:
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1562` → after: `L1562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1562) · [Before (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1562)

```diff
-           return (0, Sx.w)(mm) ? "public" : "private"
+           return (0, NE.y)(DD) ? "public" : "private"
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580) · [Before (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580)

```diff
-             Ux.k.LK("sessionReplayGameQuit", {
+             BE.l.Ou("sessionReplayGameQuit", {
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1582` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582) · [Before (L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582)

```diff
-               gameName: "string" === typeof am ? am : null
+               gameName: "string" === typeof cD ? cD : null
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1585` → after: `L1585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585) · [Before (L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585)

```diff
-           isMenuOpen: Bx.s,
+           isMenuOpen: LE.t,
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1591-L1592` → after: `L1591-L1592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1591-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592) · [Before (L1591-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592)

```diff
-             isTouchScreen: () => Gx.e.get("isTouchScreen"),
-             getInputDevice: () => Gx.e.get("activeInputDevice"),
+             isTouchScreen: () => QE.d.get("isTouchScreen"),
+             getInputDevice: () => QE.d.get("activeInputDevice"),
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596) · [Before (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596)

```diff
-               Ux.k.LK("sessionReplayStayProgress", mm)
+               BE.l.Ou("sessionReplayStayProgress", DD)
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1602` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602) · [Before (L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602)

```diff
-         const mm = (0, px.b)(),
+         const DD = (0, xE.d)(),
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1605-L1606` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606) · [Before (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606)

```diff
-         const Qm = Gx.e.get("gameState");
-         "inGame" === Qm ? this.joinConnectedGame() : "loadingScreen" !== Qm && "findingLobby" !== Qm || this.leaves.joinStarted(), this.subscribeToGameFlow(), new tQ(this.replay, this.leaves.quitContext).start(), new VQ(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
+         const aD = QE.d.get("gameState");
+         "inGame" === aD ? this.joinConnectedGame() : "loadingScreen" !== aD && "findingLobby" !== aD || this.leaves.joinStarted(), this.subscribeToGameFlow(), new ba(this.replay, this.leaves.quitContext).start(), new Fa(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1609` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609) · [Before (L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609)

```diff
-           this.qP()
+           this.wW()
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1620` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620) · [Before (L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620)

```diff
-           const am = null !== (xm = null === (Qm = this.flows.stay) || void 0 === Qm ? void 0 : Qm.playableAtMs) && void 0 !== xm ? xm : null;
+           const cD = null !== (ED = null === (aD = this.flows.stay) || void 0 === aD ? void 0 : aD.playableAtMs) && void 0 !== ED ? ED : null;
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1629` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629) · [Before (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629)

```diff
-         Ux.k.subscribe("joinedGame", (mm => {
+         BE.l.subscribe("joinedGame", (DD => {
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1635` → after: `L1635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1635) · [Before (L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1635)

```diff
-         })), Ux.k.subscribe("leaveGame", (() => {
+         })), BE.l.subscribe("leaveGame", (() => {
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637) · [Before (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637)

```diff
-           const Qm = null !== (mm = null === (xm = this.flows.stay) || void 0 === xm ? void 0 : xm.name) && void 0 !== mm ? mm : null;
+           const aD = null !== (DD = null === (ED = this.flows.stay) || void 0 === ED ? void 0 : ED.name) && void 0 !== DD ? DD : null;
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1639` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1639) · [Before (L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1639)

```diff
-         })), Ux.k.subscribe("replayViewer|replayLoaded", (() => {
+         })), BE.l.subscribe("replayViewer|replayLoaded", (() => {
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1642` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642) · [Before (L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642)

```diff
-         })), Ux.k.subscribe("matchmakeAndPlayStepCompleted", (mm => {
+         })), BE.l.subscribe("matchmakeAndPlayStepCompleted", (DD => {
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1647) · [Before (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1647)

```diff
-         })), Ux.k.subscribe("leftPlayPage", (() => {
+         })), BE.l.subscribe("leftPlayPage", (() => {
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1649` → after: `L1649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1649) · [Before (L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1649)

```diff
-         })), Ux.k.subscribe("joinFailed", (mm => {
+         })), BE.l.subscribe("joinFailed", (DD => {
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1660` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1660) · [Before (L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1660)

```diff
-         })), Ux.k.subscribe("kickedForAfk", (() => {
+         })), BE.l.subscribe("kickedForAfk", (() => {
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1662-L1663` → after: `L1662-L1663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1662-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663) · [Before (L1662-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663)

```diff
-           this.leaves.kickedForAfk(null !== (mm = null === (xm = this.flows.stay) || void 0 === xm ? void 0 : xm.name) && void 0 !== mm ? mm : null)
-         })), Ux.k.subscribe("unwantedLeftGame", (mm => {
+           this.leaves.kickedForAfk(null !== (DD = null === (ED = this.flows.stay) || void 0 === ED ? void 0 : ED.name) && void 0 !== DD ? DD : null)
+         })), BE.l.subscribe("unwantedLeftGame", (DD => {
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1670) · [Before (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1670)

```diff
-         })), Ux.k.subscribe("appManagerUpdated|gameState", (mm => {
+         })), BE.l.subscribe("appManagerUpdated|gameState", (DD => {
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1672` → after: `L1672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1672) · [Before (L1672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1672)

```diff
-             entry_source: Gx.e.get("gameEntrySource")
+             entry_source: QE.d.get("gameEntrySource")
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676) · [Before (L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676)

```diff
-         })), Ux.k.subscribe("appManagerUpdated|gameEntrySource", (mm => {
+         })), BE.l.subscribe("appManagerUpdated|gameEntrySource", (DD => {
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1680` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680) · [Before (L1680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680)

```diff
-         })), Ux.k.subscribe("sessionReplayPlayerKill", (mm => {
+         })), BE.l.subscribe("sessionReplayPlayerKill", (DD => {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1690` → after: `L1690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690) · [Before (L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690)

```diff
-         (0, Ex.e)() || (0, Nx.g)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, oE.e)() || (0, JE.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1696` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696) · [Before (L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696)

```diff
-         if ((0, Nx.g)()) return;
+         if ((0, JE.f)()) return;
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1705-L1707` → after: `L1705-L1707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1705-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705-L1707) · [Before (L1705-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705-L1707)

```diff
-         const Qm = (0, Sx.w)(xm),
-           am = Gx.e.get("gameEntrySource");
-         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, mm, "autoReconnect" === am || "manualReconnect" === am), "inGame" === Gx.e.get("gameState") && this.flows.gamePlayable();
+         const aD = (0, NE.y)(ED),
+           cD = QE.d.get("gameEntrySource");
+         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, DD, "autoReconnect" === cD || "manualReconnect" === cD), "inGame" === QE.d.get("gameState") && this.flows.gamePlayable();
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1710` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710) · [Before (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710)

```diff
-             game_name: (0, rx.qb)(mm),
+             game_name: (0, tE.Gb)(DD),
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1713-L1714` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1713-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714) · [Before (L1713-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714)

```diff
-             game_analytics_id: (0, dx.h)(mm, Qm),
-             is_custom_game: (0, sx.g)(mm),
+             game_analytics_id: (0, KE.f)(DD, aD),
+             is_custom_game: (0, HE.k)(DD),
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1723` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723) · [Before (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723)

```diff
-           $screen_name: Om.is_custom_game ? `custom: ${Om.game_analytics_id}` : Om.game_name
+           $screen_name: kD.is_custom_game ? `custom: ${kD.game_analytics_id}` : kD.game_name
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1753` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753) · [Before (L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753)

```diff
-             }), this.replay.addReplayMarker(am.r.death, Om)
+             }), this.replay.addReplayMarker(cD.t.death, kD)
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1773` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773) · [Before (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773)

```diff
-         this.flows.Py();
+         this.flows.My();
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1775` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775) · [Before (L1775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775)

```diff
-         this.replay.addFpsSample(Om && Qm && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / xm : null);
+         this.replay.addFpsSample(kD && aD && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / ED : null);
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1778` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778) · [Before (L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778)

```diff
-         (null !== nm && this.replay.addPingSample(nm), this.framesThisTick = 0, this.lastTickMs = mm, this.ticks++, this.ticks % 2 === 0) && (Om && (this.inputSinceActiveMarker || !0 === (null === (gm = (0, px.b)()) || void 0 === gm ? void 0 : gm.isHeld())) && this.replay.addRepl … [truncated]
+         (null !== TD && this.replay.addPingSample(TD), this.framesThisTick = 0, this.lastTickMs = DD, this.ticks++, this.ticks % 2 === 0) && (kD && (this.inputSinceActiveMarker || !0 === (null === (vD = (0, xE.d)()) || void 0 === vD ? void 0 : vD.isHeld())) && this.replay.addRepl … [truncated]
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1782-L1786` → after: `L1782-L1786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1782-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786) · [Before (L1782-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786)

```diff
-     var ZQ = Qm(43224),
-       kQ = Qm(1493),
-       oQ = Qm(1485),
-       SQ = Qm(43233),
-       TQ = Qm(43313);
+     var Ma = aD(43551),
+       Aa = aD(1546),
+       Pa = aD(1530),
+       Na = aD(43553),
+       Ga = aD(43646);
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805) · [Before (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805)

```diff
-       return SQ.g.fetch(mm, {
+       return Na.f.fetch(DD, {
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1811` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811) · [Before (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811)

```diff
-         signal: (0, kQ.y)(3e4)
+         signal: (0, Aa.F)(3e4)
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1818` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818) · [Before (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818)

```diff
-         this.uploadToken = mm, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (xm = … [truncated]
+         this.uploadToken = DD, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (ED = … [truncated]
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1851-L1852` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852) · [Before (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852)

```diff
-           am = (0, SQ.i)(JSON.stringify(Qm));
-         Qm.properties.length > ZQ.m || Qm.event.length > ZQ.i || dQ(this.uploadToken) + am > ZQ.d ? console.warn(`Session replay timeline event ${Qm.event.slice(0,ZQ.i)} is too large for index-server; dropped.`) : (this.queue.push({
+           cD = (0, Na.g)(JSON.stringify(aD));
+         aD.properties.length > Ma.n || aD.event.length > Ma.l || Ka(this.uploadToken) + cD > Ma.e ? console.warn(`Session replay timeline event ${aD.event.slice(0,Ma.l)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1901` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901) · [Before (L1901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901)

```diff
-         for (; this.queue.length > 0 && xm.length < ZQ.e && this.queue[0].uploadToken === mm.uploadToken && Qm + this.queue[0].bytes <= 32768;) {
+         for (; this.queue.length > 0 && ED.length < Ma.i && this.queue[0].uploadToken === DD.uploadToken && aD + this.queue[0].bytes <= 32768;) {
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1918-L1919` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919) · [Before (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919)

```diff
-         for (const Om of mm.events)(++Om.attempts < 3 ? am : Xm).push(Om);
-         Xm.length > 0 && (this.settle(mm, Xm), console.error(`Session replay timeline: dropped ${Xm.length} events after 3 attempts.`)), this.rejournal(mm, am), this.retries.push(...am), this.trimToCap()
+         for (const kD of DD.events)(++kD.attempts < 3 ? cD : mD).push(kD);
+         mD.length > 0 && (this.settle(DD, mD), console.error(`Session replay timeline: dropped ${mD.length} events after 3 attempts.`)), this.rejournal(DD, cD), this.retries.push(...cD), this.trimToCap()
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930) · [Before (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930)

```diff
-           Xm = await this.post(this.url, am, (0, SQ.i)(am), xm), Om = await (0, TQ.h)(Xm)
+           mD = await this.post(this.url, cD, (0, Na.g)(cD), ED), kD = await (0, Ga.h)(mD)
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1934` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934) · [Before (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934)

```diff
-         return "dropped" === Om.outcome ? console.error(`Session replay timeline upload failed with ${Xm.status}; dropped ${mm.events.length} events.`) : "refused" === Om.outcome && console.warn(`Session replay timeline refused: ${Om.reason}; dropping this recording's events.`),  … [truncated]
+         return "dropped" === kD.outcome ? console.error(`Session replay timeline upload failed with ${mD.status}; dropped ${DD.events.length} events.`) : "refused" === kD.outcome && console.warn(`Session replay timeline refused: ${kD.reason}; dropping this recording's events.`),  … [truncated]
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1937-L1939` → after: `L1937-L1939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1937-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939) · [Before (L1937-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939)

```diff
-     var hQ = Qm(43207),
-       UQ = Qm(7925),
-       NQ = Qm(1595);
+     var qa = aD(43530),
+       Ba = aD(7948),
+       Ja = aD(1665);
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1956` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1956) · [Before (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1956)

```diff
-                 supportedCompression: [Xm.e.GZipJS],
+                 supportedCompression: [mD.d.GZipJS],
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1973` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1973) · [Before (L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1973)

```diff
-           }(mm.posthog.projectApiKey), Xm.g.init(mm.posthog.projectApiKey, Mm({
+           }(DD.posthog.projectApiKey), mD.f.init(DD.posthog.projectApiKey, zD({
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1979-L1981` → after: `L1979-L1981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1979-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981) · [Before (L1979-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981)

```diff
-             showsChat: (0, am.G)(Qm),
-             showsInputs: (0, am.I)(Qm),
-             allowAutomatedBrowsers: (0, UQ.b)((0, UQ.f)(), !1),
+             showsChat: (0, cD.H)(aD),
+             showsInputs: (0, cD.J)(aD),
+             allowAutomatedBrowsers: (0, Ba.c)((0, Ba.h)(), !1),
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1990` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1990) · [Before (L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1990)

```diff
-           })), gm && Xm.g.startSessionRecording({
+           })), vD && mD.f.startSessionRecording({
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1992-L1993` → after: `L1992-L1993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1992-L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1992-L1993) · [Before (L1992-L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1992-L1993)

```diff
-           }), this.expectedSessionId = Qm.recordingId, Xm.g.onSessionId((mm => {
-             mm !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${mm} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+           }), this.expectedSessionId = aD.recordingId, mD.f.onSessionId((DD => {
+             DD !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${DD} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2006` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006) · [Before (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006)

```diff
-               client_build: ex.c
+               client_build: yE.d
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008) · [Before (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008)

```diff
-             Xm.g.register(am), null !== mm.videoStatus && Xm.g.register({
+             mD.f.register(cD), null !== DD.videoStatus && mD.f.register({
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2010` → after: `L2010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2010) · [Before (L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2010)

```diff
-             }), Xm.g.setPersonProperties(am, {
+             }), mD.f.setPersonProperties(cD, {
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2018` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2018) · [Before (L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2018)

```diff
-                 Xm.g.register({
+                 mD.f.register({
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2022-L2024` → after: `L2022-L2024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2022-L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2022-L2024) · [Before (L2022-L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2022-L2024)

```diff
-               Qm = (0, Px.s)();
-             null !== Qm && xm(Qm), (0, Px.o)(xm)
-           }(Qm.anonymised), this.fpsMonitor = new Om.b({
+               aD = (0, eE.v)();
+             null !== aD && ED(aD), (0, eE.u)(ED)
+           }(aD.anonymised), this.fpsMonitor = new kD.c({
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028) · [Before (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028)

```diff
-               }), Ux.k.LK("sessionReplayLowFps", {
+               }), BE.l.Ou("sessionReplayLowFps", {
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037) · [Before (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037)

```diff
-               }), Ux.k.LK("sessionReplayLowFps", {
+               }), BE.l.Ou("sessionReplayLowFps", {
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042) · [Before (L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042)

```diff
-             dashboardHost: null !== (xm = mm.posthog.dashboardHost) && void 0 !== xm ? xm : mm.posthog.apiHost,
+             dashboardHost: null !== (ED = DD.posthog.dashboardHost) && void 0 !== ED ? ED : DD.posthog.apiHost,
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2044` → after: `L2044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2044) · [Before (L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2044)

```diff
-             getSessionId: () => Xm.g.get_session_id(),
+             getSessionId: () => mD.f.get_session_id(),
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2053` → after: `L2053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2053) · [Before (L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2053)

```diff
-         Xm.g.capture(mm, xm)
+         mD.f.capture(DD, ED)
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2056` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2056) · [Before (L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2056)

```diff
-         Xm.g.capture(mm, xm, {
+         mD.f.capture(DD, ED, {
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2062` → after: `L2062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2062) · [Before (L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2062)

```diff
-         Xm.g.capture(mm, xm, {
+         mD.f.capture(DD, ED, {
```

#### 170. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2083` → after: `L2083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2083) · [Before (L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2083)

```diff
-         Xm.g.register({
+         mD.f.register({
```

#### 171. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095) · [Before (L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095)

```diff
-         this.heldMarkers.add(am.r.videoPaused, {
+         this.heldMarkers.add(cD.t.videoPaused, {
```

#### 172. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2101` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2101) · [Before (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2101)

```diff
-         Xm.g.stopSessionRecording(), Xm.g.register({
+         mD.f.stopSessionRecording(), mD.f.register({
```

#### 173. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2106` → after: `L2106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2106) · [Before (L2106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2106)

```diff
-         this.stopDomRecording(), Xm.g.set_config({
+         this.stopDomRecording(), mD.f.set_config({
```

#### 174. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2115` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2115) · [Before (L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2115)

```diff
-         return !(null === (mm = Xm.g.sessionRecording) || void 0 === mm || !mm.started) && (im().rrweb.record.takeFullSnapshot(), !0)
+         return !(null === (DD = mD.f.sessionRecording) || void 0 === DD || !DD.started) && (fD().rrweb.record.takeFullSnapshot(), !0)
```

#### 175. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2134-L2135` → after: `L2134-L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2134-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135) · [Before (L2134-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135)

```diff
-         this.clockMarked = this.addReplayMarker(am.r.clock, {
-           epochMs: (0, hQ.b)(),
+         this.clockMarked = this.addReplayMarker(cD.t.clock, {
+           epochMs: (0, qa.c)(),
```

#### 176. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2145` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2145) · [Before (L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2145)

```diff
-         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Xm.g.sessionRecordingStarted()) && null !== (xm = null === (Qm = Xm.g.sessionRecording) || void 0 === Qm ? void 0 : Qm.tryAddCustomEvent(mm, am)) && void 0 !== xm && xm
+         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || mD.f.sessionRecordingStarted()) && null !== (ED = null === (aD = mD.f.sessionRecording) || void 0 === aD ? void 0 : aD.tryAddCustomEvent(DD, cD)) && void 0 !== ED && ED
```

#### 177. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2148` → after: `L2148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2148) · [Before (L2148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2148)

```diff
-         this.unregisterGameContext(), this.gameContextKeys = Object.keys(xm), Xm.g.register(xm), this.firstGameJoined || (this.firstGameJoined = !0, Xm.g.setPersonProperties(void 0, {
+         this.unregisterGameContext(), this.gameContextKeys = Object.keys(ED), mD.f.register(ED), this.firstGameJoined || (this.firstGameJoined = !0, mD.f.setPersonProperties(void 0, {
```

#### 178. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2165` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2165) · [Before (L2165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2165)

```diff
-         Xm.g.register(mm), xm && Xm.g.setPersonProperties(mm)
+         mD.f.register(DD), ED && mD.f.setPersonProperties(DD)
```

#### 179. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2187-L2188` → after: `L2187-L2188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2187-L2188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2187-L2188) · [Before (L2187-L2188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2187-L2188)

```diff
-         xm !== this.lastTagsJson && (this.lastTagsJson = xm, Xm.g.register(mm), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
-           this.personUpdateTimer = null, Xm.g.setPersonProperties(this.tags.toProperties())
+         ED !== this.lastTagsJson && (this.lastTagsJson = ED, mD.f.register(DD), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
+           this.personUpdateTimer = null, mD.f.setPersonProperties(this.tags.toProperties())
```

#### 180. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2192` → after: `L2192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2192) · [Before (L2192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2192)

```diff
-         for (const mm of this.gameContextKeys) Xm.g.unregister(mm);
+         for (const DD of this.gameContextKeys) mD.f.unregister(DD);
```

#### 181. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2197` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197) · [Before (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197)

```diff
-   43207: (mm, xm, Qm) => {
+   43530: (DD, ED, aD) => {
```

#### 182. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2199` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199) · [Before (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199)

```diff
-       b: () => Om
+       c: () => kD
```

#### 183. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2210` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210) · [Before (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210)

```diff
-   43233: (mm, xm, Qm) => {
+   43553: (DD, ED, aD) => {
```

#### 184. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2212-L2214` → after: `L2212-L2214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2212-L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2212-L2214) · [Before (L2212-L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2212-L2214)

```diff
-       e: () => Xm,
-       g: () => nm,
-       i: () => Om
+       d: () => mD,
+       f: () => TD,
+       g: () => kD
```

#### 185. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216) · [Before (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216)

```diff
-     var am = Qm(2253);
+     var cD = aD(2320);
```

#### 186. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2240` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240) · [Before (L2240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240)

```diff
-           if (nm(), null !== (Ym = xm.signal) && void 0 !== Ym && Ym.aborted || (0, am.e)()) throw cm;
+           if (TD(), null !== (nD = ED.signal) && void 0 !== nD && nD.aborted || (0, cD.b)()) throw sD;
```

#### 187. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2247` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247) · [Before (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247)

```diff
-         return (null !== (xm = this.inFlightLabels.get(mm)) && void 0 !== xm ? xm : 0) > 0
+         return (null !== (ED = this.inFlightLabels.get(DD)) && void 0 !== ED ? ED : 0) > 0
```

#### 188. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2260` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260) · [Before (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260)

```diff
-         void 0 !== mm && this.inFlightLabels.set(mm, (null !== (Qm = this.inFlightLabels.get(mm)) && void 0 !== Qm ? Qm : 0) + xm)
+         void 0 !== DD && this.inFlightLabels.set(DD, (null !== (aD = this.inFlightLabels.get(DD)) && void 0 !== aD ? aD : 0) + ED)
```

#### 189. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2269` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269) · [Before (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269)

```diff
-   43313: (mm, xm, Qm) => {
+   43646: (DD, ED, aD) => {
```

#### 190. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2271` → after: `L2271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271) · [Before (L2271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271)

```diff
-       d: () => Ym,
+       e: () => nD,
```

#### 191. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2275-L2276` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2275-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276) · [Before (L2275-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276)

```diff
-     var am = Qm(43233),
-       Xm = Qm(1493);
+     var cD = aD(43553),
+       mD = aD(1546);
```

#### 192. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280) · [Before (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280)

```diff
-       const Om = (0, am.i)(JSON.stringify({
+       const kD = (0, cD.g)(JSON.stringify({
```

#### 193. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2289` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289) · [Before (L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289)

```diff
-         const xm = (0, am.i)(JSON.stringify(cm)) + 1;
+         const ED = (0, cD.g)(JSON.stringify(sD)) + 1;
```

#### 194. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315) · [Before (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315)

```diff
-       const am = (0, Xm.y)(Om);
+       const cD = (0, mD.F)(kD);
```

#### 195. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2323` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323) · [Before (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323)

```diff
-             signal: void 0 === Qm ? am : (0, Xm.o)([am, Qm])
+             signal: void 0 === aD ? cD : (0, mD.r)([cD, aD])
```

#### 196. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329) · [Before (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329)

```diff
-         return "refused" === nm || "dropped" === nm ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Ym&&void 0!==Ym?Ym:Om.status}`), nm) : "sent" === nm ? "uploaded" : "retryLater"
+         return "refused" === TD || "dropped" === TD ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==nD&&void 0!==nD?nD:kD.status}`), TD) : "sent" === TD ? "uploaded" : "retryLater"
```

#### 197. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335) · [Before (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335)

```diff
-   14148: (mm, xm, Qm) => {
+   14287: (DD, ED, aD) => {
```

#### 198. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2337` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337) · [Before (L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337)

```diff
-       d: () => Xm
+       e: () => mD
```

#### 199. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347) · [Before (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347)

```diff
-           return `failed (${String(mm)})`
+           return `failed (${String(DD)})`
```

#### 200. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2352` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352) · [Before (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352)

```diff
-   43224: (mm, xm, Qm) => {
+   43551: (DD, ED, aD) => {
```

#### 201. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2357-L2358` → after: `L2356-L2358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2356-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2356-L2358) · [Before (L2357-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2357-L2358)

```diff
-       m: () => gm,
-       q: () => am
+       l: () => TD,
+       n: () => vD,
+       r: () => cD
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (132 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   43289: () => {
+   43627: () => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == mm(Qm) ? Qm : Qm + ""
+           return "symbol" == DD(aD) ? aD : aD + ""
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${Vm.source}`, "i"), new RegExp(Vm.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${FD.source}`, "i"), new RegExp(FD.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const am = `${mm}.${String(Qm)}`;
+         const cD = `${DD}.${String(aD)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof mm ? null !== (xm = mm.__rrweb_layer__) && void 0 !== xm ? xm : mm.__posthog_layer__ : void 0
+               return "function" == typeof DD ? null !== (ED = DD.__rrweb_layer__) && void 0 !== ED ? ED : DD.__posthog_layer__ : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             Zm = (null == mm ? void 0 : mm.toString().includes("[native code]")) ? mm : null
+             MD = (null == DD ? void 0 : DD.toString().includes("[native code]")) ? DD : null
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, lm = [], Mm = 0, pm = (xm = mm) && xm > 0 ? xm : null, wm = dm(), Im = sm)
+         }, iD = [], zD = 0, xD = (ED = DD) && ED > 0 ? ED : null, RD = KD(), XD = HD)
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (Nm -= 1) > 0 ? Em : (Em.durationMs = dm() - wm, Em.deferredStylesheetCount = Mm, jm.deferredCount += Mm, pm = null, Um(Em.durationMs, Im) ? Em : Bm = Em)
+         } : (JD -= 1) > 0 ? oD : (oD.durationMs = KD() - RD, oD.deferredStylesheetCount = zD, hD.deferredCount += zD, xD = null, BD(oD.durationMs, XD) ? oD : LD = oD)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == Xx(xm) ? xm : xm + ""
+           return "symbol" == cE(ED) ? ED : ED + ""
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const Qm = ["@import", `url(${JSON.stringify(mm.href)})`];
-         return "" === mm.layerName ? Qm.push("layer") : mm.layerName && Qm.push(`layer(${mm.layerName})`), mm.supportsText && Qm.push(`supports(${mm.supportsText})`), mm.media.length && Qm.push(mm.media.mediaText), Qm.join(" ") + ";"
+         const aD = ["@import", `url(${JSON.stringify(DD.href)})`];
+         return "" === DD.layerName ? aD.push("layer") : DD.layerName && aD.push(`layer(${DD.layerName})`), DD.supportsText && aD.push(`supports(${DD.supportsText})`), DD.media.length && aD.push(DD.media.mediaText), aD.join(" ") + ";"
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return mm && null !== (xm = null === (Qm = this.getMeta(mm)) || void 0 === Qm ? void 0 : Qm.id) && void 0 !== xm ? xm : -1
+           return DD && null !== (ED = null === (aD = this.getMeta(DD)) || void 0 === aD ? void 0 : aD.id) && void 0 !== ED ? ED : -1
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return am ? Xm ? nm && Ax.has(Jx(Qm)) ? am : "*".repeat(am.length) : Om ? Om(Qm, am, xm) : am : am
+         return cD ? mD ? TD && wE.has(WE(aD)) ? cD : "*".repeat(cD.length) : kD ? kD(aD, cD, ED) : cD : cD
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (Tx.test(gm) || rx.test(gm)) return `url(${Ym}${gm}${Ym})`;
-           if (dx.test(gm)) return `url(${Ym}${gm}${Ym})`;
-           if ("/" === gm[0]) return `url(${Ym}${function(mm){let xm="";return xm=mm.indexOf("//")>-1?mm.split("/").slice(0,3).join("/"):mm.split("/")[0],xm=xm.split("?")[0],xm}(xm)+gm}${Ym})`;
+           if (GE.test(vD) || tE.test(vD)) return `url(${nD}${vD}${nD})`;
+           if (KE.test(vD)) return `url(${nD}${vD}${nD})`;
+           if ("/" === vD[0]) return `url(${nD}${function(DD){let ED="";return ED=DD.indexOf("//")>-1?DD.split("/").slice(0,3).join("/"):DD.split("/")[0],ED=ED.split("?")[0],ED}(ED)+vD}${nD})`;
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${Ym}${cm.join("/")}${Ym})`
+           return `url(${nD}${sD.join("/")}${nD})`
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const nm = Xm.toDataURL(Qm || "image/webp", null != am ? am : .4),
-                     gm = xm.length > nm.length ? nm : xm;
+                   const TD = mD.toDataURL(aD || "image/webp", null != cD ? cD : .4),
+                     vD = ED.length > TD.length ? TD : ED;
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(mm, am) : "style" === Qm ? sx(am, Mx(mm)) : "object" === xm && "data" === Qm ? lx(mm, am) : am : lx(mm, am)
+         }(DD, cD) : "style" === aD ? HE(cD, zE(DD)) : "object" === ED && "data" === aD ? iE(DD, cD) : cD : iE(DD, cD)
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (Xm.closest(`.${xm}`)) return !0
+               if (mD.closest(`.${ED}`)) return !0
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (Gm >= fm) return QQ = !0, xQ || (xQ = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${fm}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (QD >= rD) return Ea = !0, Da || (Da = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${rD}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${am}! Error: ${mm}`)
+                         console.warn(`Cannot inline img src=${cD}! Error: ${DD}`)
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${xm}px`,
-                     rr_height: `${am}px`,
-                     rr_left: `${Math.floor(Xm+((null===(dm=Qm.defaultView)||void 0===dm?void 0:dm.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(Om+((null===(sm=Qm.defaultView)||void 0===sm?void 0:sm.scrollY)||0))}px`
+                     rr_width: `${ED}px`,
+                     rr_height: `${cD}px`,
+                     rr_left: `${Math.floor(mD+((null===(KD=aD.defaultView)||void 0===KD?void 0:KD.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(kD+((null===(HD=aD.defaultView)||void 0===HD?void 0:HD.scrollY)||0))}px`
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${xm}`, mm)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${ED}`, DD)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (xm = null == am ? void 0 : am[1]) && void 0 !== xm ? xm : null
+                 return null !== (ED = null == cD ? void 0 : cD[1]) && void 0 !== ED ? ED : null
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return mm ? mm.nodeType === mm.ELEMENT_NODE ? mm : rm.parentElement(mm) : null
+         return DD ? DD.nodeType === DD.ELEMENT_NODE ? DD : tD.parentElement(DD) : null
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (xm = this.styleIDMap.get(mm)) && void 0 !== xm ? xm : -1
+           return null !== (ED = this.styleIDMap.get(DD)) && void 0 !== ED ? ED : -1
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof Qm ? Qm : function(mm) {
+         return "boolean" == typeof aD ? aD : function(DD) {
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         fQ = (mm, xm) => `${mm}@${xm}`,
+         ra = (DD, ED) => `${DD}@${ED}`,
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 Qm = dm() - mm, am = xm, Nm > 0 || Um(Qm, null != am ? am : sm) || Qm > Wm.slowestBatchMs && (Wm.slowestBatchMs = Qm)
+                 aD = KD() - DD, cD = ED, JD > 0 || BD(aD, null != cD ? cD : HD) || aD > lD.slowestBatchMs && (lD.slowestBatchMs = aD)
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     nm = null !== (xm = mm.attributeNamespace) && void 0 !== xm ? xm : null;
+                     TD = null !== (ED = DD.attributeNamespace) && void 0 !== ED ? ED : null;
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1820-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === Qm) return `xlink:${xm}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === Qm) return `xml:${xm}`;
-                       if ("http://www.w3.org/2000/xmlns/" === Qm) return "xmlns" === xm ? xm : `xmlns:${xm}`;
+                       if ("http://www.w3.org/1999/xlink" === aD) return `xlink:${ED}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === aD) return `xml:${ED}`;
+                       if ("http://www.w3.org/2000/xmlns/" === aD) return "xmlns" === ED ? ED : `xmlns:${ED}`;
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return Xm ? `${Xm}:${xm}` : xm
+                       return mD ? `${mD}:${ED}` : ED
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         am !== xm.style.getPropertyValue(mm) || Xm !== xm.style.getPropertyPriority(mm) ? cm.styleDiff[mm] = "" === Xm ? am : [am, Xm] : cm._unchangedStyles[mm] = [am, Xm]
+                         cD !== ED.style.getPropertyValue(DD) || mD !== ED.style.getPropertyPriority(DD) ? sD.styleDiff[DD] = "" === mD ? cD : [cD, mD] : sD._unchangedStyles[DD] = [cD, mD]
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const ym = `${cm},${Km}`;
+             const uD = `${sD},${ID}`;
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         nm = Qm.getId("#document" === xm.nodeName ? xm : rm.host(xm));
+         TD = aD.getId("#document" === ED.nodeName ? ED : tD.host(ED));
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === Dm && um && Vm && Qm.querySelectorAll(`input[type="radio"][name="${um}"]`).forEach((mm => {
+                 "radio" === jD && VD && FD && aD.querySelectorAll(`input[type="radio"][name="${VD}"]`).forEach((DD => {
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return Om.CSSStyleSheet.prototype.insertRule.apply(this, [`${mm} { ${xm} }`, Qm])
+                 return kD.CSSStyleSheet.prototype.insertRule.apply(this, [`${DD} { ${ED} }`, aD])
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof xm ? xm : JSON.stringify(Array.from(new Uint8Array(xm)))
+                   fontSource: "string" == typeof ED ? ED : JSON.stringify(Array.from(new Uint8Array(ED)))
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 iy: gm
+                 zy: vD
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${xm}`)
+                   console.warn(`Custom element callback failed for ${ED}`)
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const xm of mm.plugins) ym(`plugin:${xm.name}`, (() => xm.observer(xm.callback, Qm, xm.options)))
+           for (const ED of DD.plugins) uD(`plugin:${ED.name}`, (() => ED.observer(ED.callback, aD, ED.options)))
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof xm || 0 > xm ? xm : null !== (am = (Qm || this.getLocalIdToRemoteIdMap(mm)).get(xm)) && void 0 !== am ? am : -1
+             return "number" != typeof ED || 0 > ED ? ED : null !== (cD = (aD || this.getLocalIdToRemoteIdMap(DD)).get(ED)) && void 0 !== cD ? cD : -1
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (xm = null !== (Qm = null === (am = this.attachedIframes.get(mm)) || void 0 === am ? void 0 : am.element) && void 0 !== Qm ? Qm : this.iframeElementsById.get(mm)) && void 0 !== xm ? xm : null
+             return null !== (ED = null !== (aD = null === (cD = this.attachedIframes.get(DD)) || void 0 === cD ? void 0 : cD.element) && void 0 !== aD ? aD : this.iframeElementsById.get(DD)) && void 0 !== ED ? ED : null
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058) · [Before (L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058)

```diff
-                     return xm.data.iy.forEach((xm => {
+                     return ED.data.zy.forEach((ED => {
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159) · [Before (L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159)

```diff
-             const Om = null !== (Qm = null === (Xm = rm.host(mm)) || void 0 === Xm ? void 0 : Xm.ownerDocument) && void 0 !== Qm ? Qm : xm,
+             const kD = null !== (aD = null === (mD = tD.host(DD)) || void 0 === mD ? void 0 : mD.ownerDocument) && void 0 !== aD ? aD : ED,
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334) · [Before (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334)

```diff
-                     return xm && "object" == typeof xm ? xm : null
+                     return ED && "object" == typeof ED ? ED : null
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343) · [Before (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343)

```diff
-                     usage: "number" == typeof Om.usage ? Om.usage | gm : gm
+                     usage: "number" == typeof kD.usage ? kD.usage | vD : vD
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3440` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440) · [Before (L3440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440)

```diff
-         console.warn(`[replay] canvas capture: ${mm}`, ...Qm)
+         console.warn(`[replay] canvas capture: ${DD}`, ...aD)
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3501` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501) · [Before (L3501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501)

```diff
-               return Za(`disabled because the encode worker did not start. ${Aa}`, mm), void Ym()
+               return Mc(`disabled because the encode worker did not start. ${wc}`, DD), void nD()
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506) · [Before (L3506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506)

```diff
-               em = !0, Za(`stopped because the encode worker failed. ${Aa}`, mm), cancelAnimationFrame(Dm), null === (xm = Km.terminate) || void 0 === xm || xm.call(Km), this.resetFrameDedup = null
+               yD = !0, Mc(`stopped because the encode worker failed. ${wc}`, DD), cancelAnimationFrame(jD), null === (ED = ID.terminate) || void 0 === ED || ED.call(ID), this.resetFrameDedup = null
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812) · [Before (L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812)

```diff
-                           if (xm.media && "string" == typeof xm.media.mediaText) return `@media ${xm.media.mediaText} {`;
+                           if (ED.media && "string" == typeof ED.media.mediaText) return `@media ${ED.media.mediaText} {`;
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3816` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816) · [Before (L3816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816)

```diff
-                             return `${mm.selectorText} {${Qm?" "+Qm:""}`
+                             return `${DD.selectorText} {${aD?" "+aD:""}`
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818) · [Before (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818)

```diff
-                           if ("containerName" in xm) return "string" != typeof xm.containerQuery || xm.containerName && !Dx.test(xm.containerName) ? null : `@container ${xm.containerName?`${xm.containerName} `:""}${xm.containerQuery} {`;
+                           if ("containerName" in ED) return "string" != typeof ED.containerQuery || ED.containerName && !jE.test(ED.containerName) ? null : `@container ${ED.containerName?`${ED.containerName} `:""}${ED.containerQuery} {`;
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827) · [Before (L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827)

```diff
-                             return "" === am || "Object" === am || "CSSSupportsRule" === am ? `@supports ${xm.conditionText} {` : null
+                             return "" === cD || "Object" === cD || "CSSSupportsRule" === cD ? `@supports ${ED.conditionText} {` : null
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829) · [Before (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829)

```diff
-                           return "string" == typeof xm.name ? "keyText" in xm.cssRules[0] ? Dx.test(xm.name) ? `@keyframes ${xm.name} {` : null : "" === xm.name ? "@layer {" : ux.test(xm.name) ? `@layer ${xm.name} {` : null : null
+                           return "string" == typeof ED.name ? "keyText" in ED.cssRules[0] ? jE.test(ED.name) ? `@keyframes ${ED.name} {` : null : "" === ED.name ? "@layer {" : VE.test(ED.name) ? `@layer ${ED.name} {` : null : null
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913) · [Before (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913)

```diff
-                     let nm = mm > 0 ? mm : 1;
+                     let TD = DD > 0 ? DD : 1;
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942) · [Before (L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942)

```diff
-                   text: () => Qm ? am : null,
+                   text: () => aD ? cD : null,
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981) · [Before (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981)

```diff
-                   Km && this.pendingDeferredSheets.delete(nm), Um(ym = dm() - Ym, null != (em = cm) ? em : sm) || (jm.totalMs += ym, ym > jm.slowestSliceMs && (jm.slowestSliceMs = ym))
+                   ID && this.pendingDeferredSheets.delete(TD), BD(uD = KD() - nD, null != (yD = sD) ? yD : HD) || (hD.totalMs += uD, uD > hD.slowestSliceMs && (hD.slowestSliceMs = uD))
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4187` → after: `L4187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187) · [Before (L4187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187)

```diff
-           } : void 0 !== tm ? tm : {
+           } : void 0 !== bD ? bD : {
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712) · [Before (L4712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712)

```diff
-                 Om = null !== (mm = null !== (xm = null !== (Qm = null !== (am = Xm.fullscreenElement) && void 0 !== am ? am : Xm.webkitFullscreenElement) && void 0 !== Qm ? Qm : Xm.mozFullScreenElement) && void 0 !== xm ? xm : Xm.msFullscreenElement) && void 0 !== mm ? mm : null … [truncated]
+                 kD = null !== (DD = null !== (ED = null !== (aD = null !== (cD = mD.fullscreenElement) && void 0 !== cD ? cD : mD.webkitFullscreenElement) && void 0 !== aD ? aD : mD.mozFullScreenElement) && void 0 !== ED ? ED : mD.msFullscreenElement) && void 0 !== DD ? DD : null … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4765` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765) · [Before (L4765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765)

```diff
-       new RegExp(`^${wa.source}`, "i"), new RegExp(wa.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${Rc.source}`, "i"), new RegExp(Rc.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788) · [Before (L4788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788)

```diff
-           return "symbol" == Ea(xm) ? xm : xm + ""
+           return "symbol" == oc(ED) ? ED : ED + ""
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4804` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804) · [Before (L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804)

```diff
-             return this.functionName ? `${this.functionName} (${this.fileName}:${mm}:${xm})` : `${this.fileName}:${mm}:${xm}`
+             return this.functionName ? `${this.functionName} (${this.fileName}:${DD}:${ED})` : `${this.fileName}:${DD}:${ED}`
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4817` → after: `L4817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817) · [Before (L4817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817)

```diff
-             if (!xm) throw new Error(`Cannot parse given url: ${mm}`);
+             if (!ED) throw new Error(`Cannot parse given url: ${DD}`);
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4919` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919) · [Before (L4919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919)

```diff
-           Xm.length > 1 && (Qm += `:eq(${Xm.indexOf(mm)})`), xm = Qm + (xm ? ">" + xm : ""), mm = am
+           mD.length > 1 && (aD += `:eq(${mD.indexOf(DD)})`), ED = aD + (ED ? ">" + ED : ""), DD = cD
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957) · [Before (L4957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957)

```diff
-             return Qm.stringLengthLimit && xm.length > Qm.stringLengthLimit && (xm = `${xm.slice(0,Qm.stringLengthLimit)}...`), xm
+             return aD.stringLengthLimit && ED.length > aD.stringLengthLimit && (ED = `${ED.slice(0,aD.stringLengthLimit)}...`), ED
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5002` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002) · [Before (L5002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002)

```diff
-             xm.reason instanceof Error ? (Qm = xm.reason, Xm = [Ca(`Uncaught (in promise) ${Qm.name}: ${Qm.message}`, am.stringifyOptions)]) : (Qm = new Error, Xm = [Ca("Uncaught (in promise)", am.stringifyOptions), Ca(xm.reason, am.stringifyOptions)]), mm({
+             ED.reason instanceof Error ? (aD = ED.reason, mD = [gc(`Uncaught (in promise) ${aD.name}: ${aD.message}`, cD.stringifyOptions)]) : (aD = new Error, mD = [gc("Uncaught (in promise)", cD.stringifyOptions), gc(ED.reason, cD.stringifyOptions)]), DD({
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064) · [Before (L5064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064)

```diff
-                   return "function" == typeof mm ? null !== (xm = mm.__rrweb_layer__) && void 0 !== xm ? xm : mm.__posthog_layer__ : void 0
+                   return "function" == typeof DD ? null !== (ED = DD.__rrweb_layer__) && void 0 !== ED ? ED : DD.__posthog_layer__ : void 0
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086) · [Before (L5086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086)

```diff
-       const OX = null != mX ? mX : {},
+       const mm = null != dc ? dc : {},
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104) · [Before (L5104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104)

```diff
-         return xm > Qm && (am.warn("min cannot be greater than max."), xm = Qm), VX(mm) ? mm > Qm ? (am.warn(" cannot be  greater than max: " + Qm + ". Using max value instead."), Qm) : xm > mm ? (am.warn(" cannot be less than min: " + xm + ". Using min value instead."), xm) : mm … [truncated]
+         return ED > aD && (cD.warn("min cannot be greater than max."), ED = aD), jm(DD) ? DD > aD ? (cD.warn(" cannot be  greater than max: " + aD + ". Using max value instead."), aD) : ED > DD ? (cD.warn(" cannot be less than min: " + ED + ". Using min value instead."), ED) : DD … [truncated]
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5146` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146) · [Before (L5146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146)

```diff
-           }(AX, `Native gzip produced invalid output: ${mm}`)
+           }(Mm, `Native gzip produced invalid output: ${DD}`)
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245) · [Before (L5245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245)

```diff
-               Qm.error(`You must initialize PostHog before calling ${mm}`)
+               aD.error(`You must initialize PostHog before calling ${DD}`)
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247) · [Before (L5247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247)

```diff
-             createLogger: (xm, Qm) => sX(`${mm} ${xm}`, Qm)
+             createLogger: (ED, aD) => Qm(`${DD} ${ED}`, aD)
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5266` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266) · [Before (L5266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266)

```diff
-         } = null != am ? am : {};
+         } = null != cD ? cD : {};
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280) · [Before (L5280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280)

```diff
-           if (cX(mm)) return null !== (xm = mm.__posthog_layer__) && void 0 !== xm ? xm : mm.__rrweb_layer__
+           if (Im(DD)) return null !== (ED = DD.__posthog_layer__) && void 0 !== ED ? ED : DD.__rrweb_layer__
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5347` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347) · [Before (L5347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347)

```diff
-             return eX(mm) && mm ? mm : xm
+             return Sm(DD) && DD ? DD : ED
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374) · [Before (L5374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374)

```diff
-         return Math.min(RX, null !== (xm = mm.payloadSizeLimitBytes) && void 0 !== xm ? xm : RX)
+         return Math.min(Om, null !== (ED = DD.payloadSizeLimitBytes) && void 0 !== ED ? ED : Om)
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406) · [Before (L5406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406)

```diff
-         return eX(Xm) && (Xm = parseInt(Xm)), Xm > Qm ? `[SessionRecording] ${am} body too large to record (${Xm} bytes)` : mm
+         return Sm(mD) && (mD = parseInt(mD)), mD > aD ? `[SessionRecording] ${cD} body too large to record (${mD} bytes)` : DD
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5506` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506) · [Before (L5506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506)

```diff
-         return DX(nm) ? nm : Om(nm)
+         return Vm(TD) ? TD : kD(TD)
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5608` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608) · [Before (L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608)

```diff
-         return `${SO}: ${mm}`
+         return `${Gk}: ${DD}`
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612) · [Before (L5612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612)

```diff
-         return `[SessionReplay] Body too large to record (> ${mm} bytes)`
+         return `[SessionReplay] Body too large to record (> ${DD} bytes)`
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739) · [Before (L5739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739)

```diff
-             if (Om && nm) return `Content-Type ${Om} is not supported`;
+             if (kD && TD) return `Content-Type ${kD} is not supported`;
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110) · [Before (L6110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110)

```diff
-         return 0 === xm ? yn : (null == mm ? void 0 : mm.get_property(Qm ? am + Qm : Xm)) === Om ? cn : Kn
+         return 0 === ED ? ST : (null == DD ? void 0 : DD.get_property(aD ? cD + aD : mD)) === kD ? uT : yT
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116) · [Before (L6116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116)

```diff
-           return "regex" === xm.matching && (null !== (am = null == Qm ? void 0 : Qm.get(xm.url)) && void 0 !== am ? am : new RegExp(xm.url)).test(mm)
+           return "regex" === ED.matching && (null !== (cD = null == aD ? void 0 : aD.get(ED.url)) && void 0 !== cD ? cD : new RegExp(ED.url)).test(DD)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121) · [Before (L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121)

```diff
-         return mm.includes("trigger_activated") ? cn : mm.includes("trigger_pending") ? Kn : yn
+         return DD.includes("trigger_activated") ? uT : DD.includes("trigger_pending") ? yT : ST
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6268` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268) · [Before (L6268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268)

```diff
-                   Om = DX(xm) ? !0 === xm : Qm ? xm === Qm : !!xm
+                   kD = Vm(ED) ? !0 === ED : aD ? ED === aD : !!ED
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381) · [Before (L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381)

```diff
-         return xm ? On : "trigger_activated" === Qm ? nn : "trigger_pending" === Qm ? gn : !1 === mm.isSampled ? Xn : nn
+         return ED ? TT : "trigger_activated" === aD ? vT : "trigger_pending" === aD ? nT : !1 === DD.isSampled ? kT : vT
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6392` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392) · [Before (L6392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392)

```diff
-         return Qm && "trigger_pending" === xm ? gn : Qm && "trigger_disabled" === xm || am && !mm.isSampled ? Xn : !0 === mm.isSampled ? On : nn
+         return aD && "trigger_pending" === ED ? nT : aD && "trigger_disabled" === ED || cD && !DD.isSampled ? kT : !0 === DD.isSampled ? TT : vT
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520) · [Before (L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520)

```diff
-           var am = new(mm instanceof hn ? hn : mm instanceof Un ? Un : fn)(Qm - xm);
+           var cD = new(DD instanceof BT ? BT : DD instanceof JT ? JT : qT)(aD - ED);
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6698` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698) · [Before (L6698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698)

```diff
-             return (null !== (xm = null === (Qm = mm.removes) || void 0 === Qm ? void 0 : Qm.length) && void 0 !== xm ? xm : 0) + (null !== (am = null === (Xm = mm.attributes) || void 0 === Xm ? void 0 : Xm.length) && void 0 !== am ? am : 0) + (null !== (Om = null === (nm = mm.te … [truncated]
+             return (null !== (ED = null === (aD = DD.removes) || void 0 === aD ? void 0 : aD.length) && void 0 !== ED ? ED : 0) + (null !== (cD = null === (mD = DD.attributes) || void 0 === mD ? void 0 : mD.length) && void 0 !== cD ? cD : 0) + (null !== (kD = null === (TD = DD.te … [truncated]
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6728-L6729` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6728-L6729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729) · [Before (L6728-L6729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729)

```diff
-             bucketSize: null !== (Qm = this.it.bucketSize) && void 0 !== Qm ? Qm : 100,
-             refillRate: null !== (am = this.it.refillRate) && void 0 !== am ? am : 10,
+             bucketSize: null !== (aD = this.it.bucketSize) && void 0 !== aD ? aD : 100,
+             refillRate: null !== (cD = this.it.refillRate) && void 0 !== cD ? cD : 10,
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6733` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733) · [Before (L6733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733)

```diff
-           }), this.dt = null !== (Xm = this.it.bytesBucketSize) && void 0 !== Xm ? Xm : 0, this.ht = null !== (Om = this.it.bytesRefillRate) && void 0 !== Om ? Om : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
+           }), this.dt = null !== (mD = this.it.bytesBucketSize) && void 0 !== mD ? mD : 0, this.ht = null !== (kD = this.it.bytesRefillRate) && void 0 !== kD ? kD : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6735` → after: `L6735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735) · [Before (L6735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735)

```diff
-           this.xt = VX(nm) && Number.isFinite(nm) && nm > 0 ? nm : 3e5
+           this.xt = jm(TD) && Number.isFinite(TD) && TD > 0 ? TD : 3e5
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6858` → after: `L6858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858) · [Before (L6858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858)

```diff
-           const am = "person" === mm.type ? Qm : xm,
+           const cD = "person" === DD.type ? aD : ED,
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6869` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869) · [Before (L6869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869)

```diff
-         return xm ? mm : "!" + mm
+         return ED ? DD : "!" + DD
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6904` → after: `L6904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904) · [Before (L6904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904)

```diff
-             return VX(Qm) ? Qm : null
+             return jm(aD) ? aD : null
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6930` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930) · [Before (L6930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930)

```diff
-             Km && (ym ? this.qt("sampled") : og.warn(`Sample rate (${Qm}) has determined that this sessionId (${mm}) will not be sent to the server.`)), null === (xm = this._instance.persistence) || void 0 === xm || xm.register({
+             ID && (uD ? this.qt("sampled") : Av.warn(`Sample rate (${aD}) has determined that this sessionId (${DD}) will not be sent to the server.`)), null === (ED = this._instance.persistence) || void 0 === ED || ED.register({
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7008` → after: `L7008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008) · [Before (L7008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008)

```diff
-               return Xm ? On : am ? gn : Xn
+               return mD ? TT : cD ? nT : kT
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7069` → after: `L7069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069) · [Before (L7069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069)

```diff
-                 cm = "string" == typeof xm && xm !== mm, Km = VX(Qm) && Qm !== Om, Ym = xm === mm && VX(Qm) && Qm === Om && DX(am) ? am : null
+                 sD = "string" == typeof ED && ED !== DD, ID = jm(aD) && aD !== kD, nD = ED === DD && jm(aD) && aD === kD && Vm(cD) ? cD : null
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7125` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125) · [Before (L7125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125)

```diff
-             return this.Gt.flatMap((xm => "trigger_pending" !== xm.triggerStatusNoSideEffects(mm) ? [] : xm.getPendingTriggerConditions(mm).map((mm => `trigger group "${xm.group.name}": ${mm}`))))
+             return this.Gt.flatMap((ED => "trigger_pending" !== ED.triggerStatusNoSideEffects(DD) ? [] : ED.getPendingTriggerConditions(DD).map((DD => `trigger group "${ED.group.name}": ${DD}`))))
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7280` → after: `L7280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280) · [Before (L7280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280)

```diff
-           Xm = 0 > am ? Qm : Qm.slice(am + 1);
+           mD = 0 > cD ? aD : aD.slice(cD + 1);
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7282` → after: `L7282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282) · [Before (L7282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282)

```diff
-           return xm(Xm) ? Xm : void 0
+           return ED(mD) ? mD : void 0
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7306` → after: `L7306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306) · [Before (L7306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306)

```diff
-           return Xm.length ? Xm : void 0
+           return mD.length ? mD : void 0
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7318` → after: `L7318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318) · [Before (L7318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318)

```diff
-               Qm = "string" == typeof mm ? [mm] : vX(mm) ? mm : [],
+               aD = "string" == typeof DD ? [DD] : sm(DD) ? DD : [],
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7330` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330) · [Before (L7330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330)

```diff
-           const am = "@type" === cm ? Om.length ? "string" == typeof Xm ? Om[0] : Om : void 0 : "@id" === cm ? jg(lg(mm, cm), xm) : Wg(lg(mm, cm), Qm.maskUrl);
+           const cD = "@type" === sD ? kD.length ? "string" == typeof mD ? kD[0] : kD : void 0 : "@id" === sD ? lv(xv(DD, sD), ED) : fv(xv(DD, sD), aD.maskUrl);
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7348` → after: `L7348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348) · [Before (L7348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348)

```diff
-         return yX(Ym) || zg(gm, "@graph", Ym), Object.keys(gm).length ? gm : null
+         return ym(nD) || Yv(vD, "@graph", nD), Object.keys(vD).length ? vD : null
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7534` → after: `L7534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534) · [Before (L7534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534)

```diff
-         return vX(mm) && 0 === mm.length ? (eY = null !== (xm = eY) && void 0 !== xm ? xm : cY([]), eY) : cY(mm)
+         return sm(DD) && 0 === DD.length ? (un = null !== (ED = un) && void 0 !== ED ? ED : nn([]), un) : nn(DD)
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7544` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544) · [Before (L7544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544)

```diff
-           return vX(mm) && 0 === mm.length ? eY || (FY = null !== (xm = FY) && void 0 !== xm ? xm : KY([]).then((mm => (eY = mm, mm))).catch((mm => {
+           return sm(DD) && 0 === DD.length ? un || (yn = null !== (ED = yn) && void 0 !== ED ? ED : sn([]).then((DD => (un = DD, DD))).catch((DD => {
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7665` → after: `L7665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665) · [Before (L7665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665)

```diff
-           return VX(xm) ? xm : null
+           return jm(ED) ? ED : null
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669) · [Before (L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669)

```diff
-           return null !== (mm = null === (xm = this.re) || void 0 === xm ? void 0 : xm.getMinimumDuration(this.sessionId)) && void 0 !== mm ? mm : null
+           return null !== (DD = null === (ED = this.re) || void 0 === ED ? void 0 : ED.getMinimumDuration(this.sessionId)) && void 0 !== DD ? DD : null
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7712` → after: `L7712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712) · [Before (L7712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712)

```diff
-             return VX(Qm) && VX(am) ? am - Qm : null
+             return jm(aD) && jm(cD) ? cD - aD : null
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7757-L7760` → after: `L7757-L7760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7757-L7760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760) · [Before (L7757-L7760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760)

```diff
-             ym = null !== (Om = null == Km ? void 0 : Km.maskAllInputs) && void 0 !== Om ? Om : null == cm ? void 0 : cm.maskAllInputs,
-             em = null !== (nm = null == Km ? void 0 : Km.maskTextSelector) && void 0 !== nm ? nm : null == cm ? void 0 : cm.maskTextSelector,
-             Fm = null !== (gm = null == Km ? void 0 : Km.blockSelector) && void 0 !== gm ? gm : null == cm ? void 0 : cm.blockSelector,
-             bm = null !== (Ym = null == Km ? void 0 : Km.maskAllElementAttributes) && void 0 !== Ym ? Ym : null == cm ? void 0 : cm.maskAllElementAttributes;
+             uD = null !== (kD = null == ID ? void 0 : ID.maskAllInputs) && void 0 !== kD ? kD : null == sD ? void 0 : sD.maskAllInputs,
+             yD = null !== (TD = null == ID ? void 0 : ID.maskTextSelector) && void 0 !== TD ? TD : null == sD ? void 0 : sD.maskTextSelector,
+             SD = null !== (vD = null == ID ? void 0 : ID.blockSelector) && void 0 !== vD ? vD : null == sD ? void 0 : sD.blockSelector,
+             CD = null !== (nD = null == ID ? void 0 : ID.maskAllElementAttributes) && void 0 !== nD ? nD : null == sD ? void 0 : sD.maskAllElementAttributes;
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7797-L7799` → after: `L7797-L7799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7797-L7799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799) · [Before (L7797-L7799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799)

```diff
-             cm = null !== (xm = null !== (Qm = null == gm ? void 0 : gm.recordCanvas) && void 0 !== Qm ? Qm : null == Ym ? void 0 : Ym.enabled) && void 0 !== xm && xm,
-             Km = null !== (am = null !== (Xm = null == gm ? void 0 : gm.canvasFps) && void 0 !== Xm ? Xm : null == Ym ? void 0 : Ym.fps) && void 0 !== am ? am : 4;
-           let ym = null !== (Om = null !== (nm = null == gm ? void 0 : gm.canvasQuality) && void 0 !== nm ? nm : null == Ym ? void 0 : Ym.quality) && void 0 !== Om ? Om : .4;
+             sD = null !== (ED = null !== (aD = null == vD ? void 0 : vD.recordCanvas) && void 0 !== aD ? aD : null == nD ? void 0 : nD.enabled) && void 0 !== ED && ED,
+             ID = null !== (cD = null !== (mD = null == vD ? void 0 : vD.canvasFps) && void 0 !== mD ? mD : null == nD ? void 0 : nD.fps) && void 0 !== cD ? cD : 4;
+           let uD = null !== (kD = null !== (TD = null == vD ? void 0 : vD.canvasQuality) && void 0 !== TD ? TD : null == nD ? void 0 : nD.quality) && void 0 !== kD ? kD : .4;
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7814` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814) · [Before (L7814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814)

```diff
-           return null != Qm ? Qm : xm
+           return null != aD ? aD : ED
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7827` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827) · [Before (L7827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827)

```diff
-             cm = !!(DX(gm) ? gm : Ym);
+             sD = !!(Vm(vD) ? vD : nD);
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7873` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873) · [Before (L7873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873)

```diff
-                   return !Qm && xm.isInitial ? Qm : am(am({}, xm), {}, {
+                   return !aD && ED.isInitial ? aD : cD(cD({}, ED), {}, {
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7891` → after: `L7891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891) · [Before (L7891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891)

```diff
-                   return bX(nm) && Om ? (YO.add(Om), Om) : null != nm ? nm : void 0
+                   return Fm(TD) && kD ? (nk.add(kD), kD) : null != TD ? TD : void 0
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7937` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937) · [Before (L7937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937)

```diff
-             return null !== (Qm = null == am ? void 0 : am.name) && void 0 !== Qm ? Qm : null == am ? void 0 : am.url
+             return null !== (aD = null == cD ? void 0 : cD.name) && void 0 !== aD ? aD : null == cD ? void 0 : cD.url
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8007` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007) · [Before (L8007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007)

```diff
-             return VX(mm) && Number.isFinite(mm) && mm >= 1e3 && 36e5 >= mm ? mm : 6e4
+             return jm(DD) && Number.isFinite(DD) && DD >= 1e3 && 36e5 >= DD ? DD : 6e4
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8009` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009) · [Before (L8009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009)

```diff
-           return null !== (xm = null === (Qm = this._instance.config.session_recording) || void 0 === Qm ? void 0 : Qm.full_snapshot_interval_millis) && void 0 !== xm ? xm : 3e5
+           return null !== (ED = null === (aD = this._instance.config.session_recording) || void 0 === aD ? void 0 : aD.full_snapshot_interval_millis) && void 0 !== ED ? ED : 3e5
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8039` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039) · [Before (L8039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039)

```diff
-               const Qm = "url" === mm ? lO : MO;
+               const aD = "url" === DD ? fk : lk;
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8058` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058) · [Before (L8058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058)

```diff
-             xm = KX(mm) ? mm : JSON.parse(mm)
+             ED = um(DD) ? DD : JSON.parse(DD)
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8064` → after: `L8064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064) · [Before (L8064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064)

```diff
-             const am = null !== (Qm = xm.cache_timestamp) && void 0 !== Qm ? Qm : Date.now();
+             const cD = null !== (aD = ED.cache_timestamp) && void 0 !== aD ? aD : Date.now();
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8186-L8187` → after: `L8186-L8187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8186-L8187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187) · [Before (L8186-L8187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187)

```diff
-           const Qm = `${this.sessionId}:${mm}`;
-           Qm !== this.Vn && (this.Vn = Qm, XY.info(`holding buffer: ${mm}. nothing is uploaded until the user interacts with the page`))
+           const aD = `${this.sessionId}:${DD}`;
+           aD !== this.Vn && (this.Vn = aD, an.info(`holding buffer: ${DD}. nothing is uploaded until the user interacts with the page`))
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8342-L8343` → after: `L8342-L8343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8342-L8343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343) · [Before (L8342-L8343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343)

```diff
-           const tm = null !== (am = null !== (Xm = null !== (Om = null == Dm ? void 0 : Dm.currentSessionId) && void 0 !== Om ? Om : null == um ? void 0 : um.nextSessionId) && void 0 !== Xm ? Xm : null == Pm ? void 0 : Pm.sessionId) && void 0 !== am ? am : this.Xt,
-             Jm = null !== (nm = null !== (gm = null !== (Ym = null == Dm ? void 0 : Dm.currentWindowId) && void 0 !== Ym ? Ym : null == um ? void 0 : um.nextWindowId) && void 0 !== gm ? gm : null == Pm ? void 0 : Pm.windowId) && void 0 !== nm ? nm : this.je;
+           const bD = null !== (cD = null !== (mD = null !== (kD = null == jD ? void 0 : jD.currentSessionId) && void 0 !== kD ? kD : null == VD ? void 0 : VD.nextSessionId) && void 0 !== mD ? mD : null == eD ? void 0 : eD.sessionId) && void 0 !== cD ? cD : this.Xt,
+             WD = null !== (TD = null !== (vD = null !== (nD = null == jD ? void 0 : jD.currentWindowId) && void 0 !== nD ? nD : null == VD ? void 0 : VD.nextWindowId) && void 0 !== vD ? vD : null == eD ? void 0 : eD.windowId) && void 0 !== TD ? TD : this.je;
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8436` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436) · [Before (L8436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436)

```diff
-           return null !== (mm = null === (xm = this.re) || void 0 === xm ? void 0 : xm.getPendingTriggerConditions(this.sessionId)) && void 0 !== mm ? mm : []
+           return null !== (DD = null === (ED = this.re) || void 0 === ED ? void 0 : ED.getPendingTriggerConditions(this.sessionId)) && void 0 !== DD ? DD : []
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8447` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447) · [Before (L8447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447)

```diff
-             am = `${this.sessionId}:${Qm}`;
+             cD = `${this.sessionId}:${aD}`;
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8450` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450) · [Before (L8450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450)

```diff
-           }), XY.info(`buffering: ${Qm}`))
+           }), an.info(`buffering: ${aD}`))
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8649` → after: `L8649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649) · [Before (L8649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649)

```diff
-             const mm = null != ym ? ym : {},
+             const DD = null != uD ? uD : {},
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8671` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671) · [Before (L8671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671)

```diff
-                 return null !== (am = Qm(mm)) && void 0 !== am ? am : null
+                 return null !== (cD = aD(DD)) && void 0 !== cD ? cD : null
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8676` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676) · [Before (L8676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676)

```diff
-           }), this.ln && (xm.maskAllInputs = null === (Xm = this.ln.maskAllInputs) || void 0 === Xm || Xm, xm.maskTextSelector = null !== (Om = this.ln.maskTextSelector) && void 0 !== Om ? Om : void 0, xm.blockSelector = null !== (nm = this.ln.blockSelector) && void 0 !== nm ? nm … [truncated]
+           }), this.ln && (ED.maskAllInputs = null === (mD = this.ln.maskAllInputs) || void 0 === mD || mD, ED.maskTextSelector = null !== (kD = this.ln.maskTextSelector) && void 0 !== kD ? kD : void 0, ED.blockSelector = null !== (TD = this.ln.blockSelector) && void 0 !== TD ? TD … [truncated]
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8679` → after: `L8679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679) · [Before (L8679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679)

```diff
-           this.Bn = null !== (mm = this.Bn) && void 0 !== mm ? mm : new Fg(Ym, {
+           this.Bn = null !== (DD = this.Bn) && void 0 !== DD ? DD : new yv(nD, {
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8683` → after: `L8683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683) · [Before (L8683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683)

```diff
-               const Qm = `Too many mutations on node '${mm}'. Rate limiting. This could be due to SVG animations or something similar`;
+               const aD = `Too many mutations on node '${DD}'. Rate limiting. This could be due to SVG animations or something similar`;
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8713` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713) · [Before (L8713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713)

```diff
-                 return xm.maskAllElementAttributes || xm.maskAttributeFn || (null == Qm ? void 0 : Qm.length) && !Qm.includes("id") ? Ug : Qm => {
+                 return ED.maskAllElementAttributes || ED.maskAttributeFn || (null == aD ? void 0 : aD.length) && !aD.includes("id") ? qv : aD => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4)

```diff
-   43182: (mm, xm, Qm) => {
+   43508: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21) · [Before (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21)

```diff
-     var gm = Qm(43188).d,
-       Ym = Qm(43196).c,
+     var vD = aD(43513).b,
+       nD = aD(43517).d,
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L23) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L23)

```diff
-     xm.c = function(mm) {
+     ED.b = function(DD) {
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39)

```diff
-   43196: (mm, xm) => {
+   43517: (DD, ED) => {
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L125)

```diff
-     }, xm.c = Km
+     }, ED.d = ID
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127)

```diff
-   43188: (mm, xm) => {
+   43513: (DD, ED) => {
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L175) · [Before (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L175)

```diff
-     }, xm.d = Om
+     }, ED.b = kD
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177)

```diff
-   43169: (mm, xm, Qm) => {
+   43500: (DD, ED, aD) => {
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L218-L221` → after: `L218-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L218-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L218-L221) · [Before (L218-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L218-L221)

```diff
-     var nm = Qm(6388),
-       gm = Qm(1753),
-       Ym = Qm(23),
-       cm = Qm(39719);
+     var TD = aD(6374),
+       vD = aD(1819),
+       nD = aD(28),
+       sD = aD(40044);
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L223) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L223)

```diff
-       ym = nm.g,
+       uD = TD.f,
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L241) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L241)

```diff
-       return mm.type === nm.d.IncrementalSnapshot ? null === (xm = mm.data) || void 0 === xm ? void 0 : xm.source : void 0
+       return DD.type === TD.c.IncrementalSnapshot ? null === (ED = DD.data) || void 0 === ED ? void 0 : ED.source : void 0
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L255) · [Before (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L255)

```diff
-           return Fm.includes(Dm(mm)) || mm.type === nm.d.Custom && (null === (xm = mm.data) || void 0 === xm ? void 0 : xm.tag) === nm.r.active
+           return SD.includes(jD(DD)) || DD.type === TD.c.Custom && (null === (ED = DD.data) || void 0 === ED ? void 0 : ED.tag) === TD.t.active
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L260) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L260)

```diff
-           if (mm.type === nm.d.Custom && "$json_ld" === (null === Qm || void 0 === Qm ? void 0 : Qm.tag)) return;
+           if (DD.type === TD.c.Custom && "$json_ld" === (null === aD || void 0 === aD ? void 0 : aD.tag)) return;
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L267` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L267) · [Before (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L267)

```diff
-         if (mm.type === nm.d.Plugin && "rrweb/console@1" === (null === am || void 0 === am ? void 0 : am.plugin)) {
+         if (DD.type === TD.c.Plugin && "rrweb/console@1" === (null === cD || void 0 === cD ? void 0 : cD.plugin)) {
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L291-L292` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L291-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L291-L292) · [Before (L291-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L291-L292)

```diff
-         const xm = mm.slice(0, cm.i);
-         this.firstUrl ??= xm, this.urls.size < cm.h && !this.urls.has(xm) && this.urlsLength + xm.length <= cm.f && (this.urls.add(xm), this.urlsLength += xm.length)
+         const ED = DD.slice(0, sD.n);
+         this.firstUrl ??= ED, this.urls.size < sD.j && !this.urls.has(ED) && this.urlsLength + ED.length <= sD.i && (this.urls.add(ED), this.urlsLength += ED.length)
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L305) · [Before (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L305)

```diff
-           if (Xm = xm ? mm : Xm, gm) null !== (Om = am) && void 0 !== Om && Om.isActive && (Qm += Math.max(1, am.end - am.start)), am = {
+           if (mD = ED ? DD : mD, vD) null !== (kD = cD) && void 0 !== kD && kD.isActive && (aD += Math.max(1, cD.end - cD.start)), cD = {
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L315) · [Before (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L315)

```diff
-     const Pm = cm.d / 3;
+     const eD = sD.e / 3;
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L337) · [Before (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L337)

```diff
-           !this.isEmpty && this.chars + Xm.length > this.chunkChars && (am.push(this.finish()), Om = !1), Om || (this.counter.addMessage(), Om = !0), this.counter.addEvent(mm), this.lines.push(Xm), this.chars += Xm.length, this.startMs = Math.min(this.startMs, mm.timestamp), this … [truncated]
+           !this.isEmpty && this.chars + mD.length > this.chunkChars && (cD.push(this.finish()), kD = !1), kD || (this.counter.addMessage(), kD = !0), this.counter.addEvent(DD), this.lines.push(mD), this.chars += mD.length, this.startMs = Math.min(this.startMs, DD.timestamp), this … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L413) · [Before (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L413)

```diff
-       return nm.byteLength > cm.b || gm > cm.d ? (console.warn(`Session replay: dropped a ${gm}-byte page recording chunk, over the size limits`), null) : {
+       return TD.byteLength > sD.b || vD > sD.e ? (console.warn(`Session replay: dropped a ${vD}-byte page recording chunk, over the size limits`), null) : {
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L421) · [Before (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L421)

```diff
-     var km = Qm(43175);
+     var AD = aD(43506);
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L465) · [Before (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L465)

```diff
-               return xm.length <= cm.d || (console.warn(`Session replay: dropped a page recording chunk of ${xm.length} characters, over the size limits`), !1)
+               return ED.length <= sD.e || (console.warn(`Session replay: dropped a page recording chunk of ${ED.length} characters, over the size limits`), !1)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L499) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L499)

```diff
-           mm.packed ??= (0, km.c)(mm.text.text)
+           DD.packed ??= (0, AD.e)(DD.text.text)
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L550-L558` → after: `L550-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L550-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L550-L558) · [Before (L550-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L550-L558)

```diff
-     var Sm = Qm(43203),
-       Tm = Qm(43219),
-       rm = Qm(6875),
-       dm = Qm(43207),
-       sm = Qm(10295),
-       Gm = Qm(43212),
-       fm = Qm(43233),
-       hm = Qm(43237),
-       Um = Qm(43243);
+     var ND = aD(43525),
+       GD = aD(43543),
+       tD = aD(6888),
+       KD = aD(43530),
+       HD = aD(10390),
+       QD = aD(43536),
+       rD = aD(43553),
+       qD = aD(43562),
+       BD = aD(43570);
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L576) · [Before (L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L576)

```diff
-         const Xm = Math.round((0, dm.b)());
+         const mD = Math.round((0, KD.c)());
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L603) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L603)

```diff
-         mm > (null !== (Qm = null === (am = this.manifest.still) || void 0 === am ? void 0 : am.atMs) && void 0 !== Qm ? Qm : -1 / 0) && (this.manifest.still = {
+         DD > (null !== (aD = null === (cD = this.manifest.still) || void 0 === cD ? void 0 : cD.atMs) && void 0 !== aD ? aD : -1 / 0) && (this.manifest.still = {
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L624) · [Before (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L624)

```diff
-           joinedAtMs: Math.round((0, dm.b)()),
+           joinedAtMs: Math.round((0, KD.c)()),
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L643-L644` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L643-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L643-L644) · [Before (L643-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L643-L644)

```diff
-           nm = Math.max(null !== (xm = Xm.unboundKeyPresses) && void 0 !== xm ? xm : 0, null !== (Qm = mm.unboundKeyPresses) && void 0 !== Qm ? Qm : 0);
-         return (Om !== Xm.furthestStep || nm !== (null !== (am = Xm.unboundKeyPresses) && void 0 !== am ? am : 0)) && (void 0 !== Om && (Xm.furthestStep = Om), nm > 0 && (Xm.unboundKeyPresses = nm), !0)
+           TD = Math.max(null !== (ED = mD.unboundKeyPresses) && void 0 !== ED ? ED : 0, null !== (aD = DD.unboundKeyPresses) && void 0 !== aD ? aD : 0);
+         return (kD !== mD.furthestStep || TD !== (null !== (cD = mD.unboundKeyPresses) && void 0 !== cD ? cD : 0)) && (void 0 !== kD && (mD.furthestStep = kD), TD > 0 && (mD.unboundKeyPresses = TD), !0)
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L648) · [Before (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L648)

```diff
-         mm && null === mm.leftAtMs && (mm.leftAtMs = Math.round((0, dm.b)()))
+         DD && null === DD.leftAtMs && (DD.leftAtMs = Math.round((0, KD.c)()))
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L660) · [Before (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L660)

```diff
-         if (this.sending) return void(this.queuedSend = Em(null !== (xm = this.queuedSend) && void 0 !== xm ? xm : [], mm));
+         if (this.sending) return void(this.queuedSend = oD(null !== (ED = this.queuedSend) && void 0 !== ED ? ED : [], DD));
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L673) · [Before (L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L673)

```diff
-           of null !== (xm = this.prepareSend(mm)) && void 0 !== xm ? xm : []) {
+           of null !== (ED = this.prepareSend(DD)) && void 0 !== ED ? ED : []) {
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L675) · [Before (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L675)

```diff
-           fm.g.sendBeacon(Nm(), JSON.stringify(Qm)) || (0, hm.b)(Nm(), Qm)
+           rD.f.sendBeacon(JD(), JSON.stringify(aD)) || (0, qD.e)(JD(), aD)
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L684) · [Before (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L684)

```diff
-           const mm = await (0, hm.b)(Nm(), xm);
+           const DD = await (0, qD.e)(JD(), ED);
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L705) · [Before (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L705)

```diff
-         this.manifest.endedAtMs = Math.round((0, dm.b)());
+         this.manifest.endedAtMs = Math.round((0, KD.c)());
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L710) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L710)

```diff
-         }), (0, Um.e)(this.requestBase(this.manifest.endedAtMs), xm)
+         }), (0, BD.c)(this.requestBase(this.manifest.endedAtMs), ED)
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L812) · [Before (L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L812)

```diff
-         return this.leaving() && mm <= Tm.e
+         return this.leaving() && DD <= GD.b
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L821) · [Before (L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L821)

```diff
-         const Om = this.manifest.requestBase(Math.max(Math.round((0, dm.b)()), Xm.endMs)),
+         const kD = this.manifest.requestBase(Math.max(Math.round((0, KD.c)()), mD.endMs)),
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L831) · [Before (L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L831)

```diff
-             domChunks: [(0, rm.e)(new Uint8Array(mm.bytes))]
+             domChunks: [(0, tD.g)(new Uint8Array(DD.bytes))]
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L833) · [Before (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L833)

```diff
-         (0, hm.b)(Nm(), nm).then((xm => {
+         (0, qD.e)(JD(), TD).then((ED => {
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L842-L846` → after: `L842-L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L842-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L842-L846) · [Before (L842-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L842-L846)

```diff
-     var pm = Qm(6529),
-       lm = Qm(89),
-       Mm = Qm(102),
-       im = Qm(32),
-       Wm = Qm(7925);
+     var xD = aD(6510),
+       iD = aD(104),
+       zD = aD(117),
+       fD = aD(44),
+       lD = aD(7948);
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L852-L853` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L852-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L852-L853) · [Before (L852-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L852-L853)

```diff
-       const xm = im.f.getItem(mm);
-       return "number" === typeof xm && Number.isFinite(xm) ? xm : null
+       const ED = fD.h.getItem(DD);
+       return "number" === typeof ED && Number.isFinite(ED) ? ED : null
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L857` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L857) · [Before (L857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L857)

```diff
-       const Xm = im.f.getItem(mm);
+       const mD = fD.h.getItem(DD);
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L862-L863` → after: `L862-L863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L862-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L862-L863) · [Before (L862-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L862-L863)

```diff
-       const xm = im.f.getItem("replayGrab");
-       return "stream" === xm ? [(0, pm.e)()] : "videoFrame" === xm || "bitmap" === xm ? [] : mm
+       const ED = fD.h.getItem("replayGrab");
+       return "stream" === ED ? [(0, xD.d)()] : "videoFrame" === ED || "bitmap" === ED ? [] : DD
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L865-L868` → after: `L865-L868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L865-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L865-L868) · [Before (L865-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L865-L868)

```diff
-     var Cm = Qm(39713),
-       Rm = Qm(1493),
-       Hm = Qm(43246),
-       mx = Qm(43249);
+     var gD = aD(40036),
+       ZD = aD(1546),
+       OD = aD(43577),
+       dD = aD(43580);
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L871) · [Before (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L871)

```diff
-       return `replayJoiner/${mm}`
+       return `replayJoiner/${DD}`
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L875) · [Before (L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L875)

```diff
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fm.g;
+         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rD.f;
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L879-L881` → after: `L879-L881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L879-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L879-L881) · [Before (L879-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L879-L881)

```diff
-         const Qm = (0, Hm.e)(mm, xm),
-           am = Cm.s + (0, Cm.w)(Qm.size);
-         return this.post(Cm.m, Qm, Qm.size, am, mm.sequence)
+         const aD = (0, OD.g)(DD, ED),
+           cD = gD.q + (0, gD.u)(aD.size);
+         return this.post(gD.j, aD, aD.size, cD, DD.sequence)
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885) · [Before (L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885)

```diff
-         return this.post(Cm.e, xm, (0, fm.i)(xm), 2 * Cm.s, mm.sequence)
+         return this.post(gD.e, ED, (0, rD.g)(ED), 2 * gD.q, DD.sequence)
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L888) · [Before (L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L888)

```diff
-         return !this.keepalive.isInFlight(xx(mm.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Cm.q}`, JSON.stringify(mm))
+         return !this.keepalive.isInFlight(DE(DD.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${gD.m}`, JSON.stringify(DD))
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L891) · [Before (L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L891)

```diff
-         const Om = `${this.baseUrl}${mm}`,
+         const kD = `${this.baseUrl}${DD}`,
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L898` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L898) · [Before (L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L898)

```diff
-             signal: (0, Rm.y)(am)
+             signal: (0, ZD.F)(cD)
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L900-L901` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L900-L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L900-L901) · [Before (L900-L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L900-L901)

```diff
-           gm = Qm <= fm.e ? await this.keepalive.fetch(Om, nm, Qm, xx(Xm)) : await fetch(Om, nm);
-         if (!gm.ok) throw new mx.b(`Part joiner ${mm} failed with ${gm.status}`, gm.status);
+           vD = aD <= rD.d ? await this.keepalive.fetch(kD, TD, aD, DE(mD)) : await fetch(kD, TD);
+         if (!vD.ok) throw new dD.d(`Part joiner ${DD} failed with ${vD.status}`, vD.status);
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908) · [Before (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908)

```diff
-         releaseUrl: `${mm.url}${Cm.q}`,
+         releaseUrl: `${DD.url}${gD.m}`,
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L911-L912` → after: `L911-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L911-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L911-L912) · [Before (L911-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L911-L912)

```diff
-           url: `${mm.url}${Cm.o}`,
-           maxBytes: Cm.i
+           url: `${DD.url}${gD.l}`,
+           maxBytes: gD.h
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L916) · [Before (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L916)

```diff
-     var Xx = Qm(7934);
+     var cE = aD(7954);
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L938` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L938) · [Before (L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L938)

```diff
-           lateUploadUntilMs: xm.expiresAtMs + Tm.h,
+           lateUploadUntilMs: ED.expiresAtMs + GD.e,
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L996` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L996) · [Before (L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L996)

```diff
-         this.record.nextDomSequence = Math.max(null !== (Xm = this.record.nextDomSequence) && void 0 !== Xm ? Xm : 0, mm + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
+         this.record.nextDomSequence = Math.max(null !== (mD = this.record.nextDomSequence) && void 0 !== mD ? mD : 0, DD + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1034) · [Before (L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1034)

```diff
-         im.f.setItem(Xx.l, !0)
+         fD.h.setItem(cE.n, !0)
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1098` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1098) · [Before (L1098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1098)

```diff
-     var Yx = Qm(41921),
+     var vE = aD(42301),
```
