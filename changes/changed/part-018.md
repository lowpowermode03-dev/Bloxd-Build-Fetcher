# Changed — Bundle Modifications Report (Part 018 / 140)

- **Updated at**: `2026-12-30T13:02 JST`
- **Part**: `18 / 140` (**408** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (2787 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 2423. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27890` → after: `L27890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L27890) · [Before (L27890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L27890)

```diff
-                           const hh = kh.days < 7 ? ` (${kh.days} ${1===kh.days?Vh("day"):Vh("days")})` : "",
+                           const KK = AK.days < 7 ? ` (${AK.days} ${1===AK.days?aK("day"):aK("days")})` : "",
```

#### 2424. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27892` → after: `L27892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L27892) · [Before (L27892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L27892)

```diff
-                           Oh = 0 === kh.players ? Vh("No players this week, so treat the reasons below as guesses.") : `${Vh("Only")} ${kh.players} ${bh}${hh}: ${Vh("too few to tell why people leave, so treat the reasons below as guesses.")}`, vh = kh.eventTypes
+                           XK = 0 === AK.players ? aK("No players this week, so treat the reasons below as guesses.") : `${aK("Only")} ${AK.players} ${wK}${KK}: ${aK("too few to tell why people leave, so treat the reasons below as guesses.")}`, VK = AK.eventTypes
```

#### 2425. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27895` → after: `L27895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L27895) · [Before (L27895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L27895)

```diff
-                         0 === bh.length && vh.length > 0 ? Zh = [`${Vh("You already log")} `, ...Ow(vh.slice(0, vw), Vh), `: ${Vh("they will say more as players come.")}`] : 0 === bh.length && null !== xh && (Zh = [`${Vh("Start with the line under")} "${xh}" ${Vh("below.")}`]);
+                         0 === wK.length && VK.length > 0 ? rK = [`${aK("You already log")} `, ...aY(VK.slice(0, AY), aK), `: ${aK("they will say more as players come.")}`] : 0 === wK.length && null !== pK && (rK = [`${aK("Start with the line under")} "${pK}" ${aK("below.")}`]);
```

#### 2426. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27897` → after: `L27897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L27897) · [Before (L27897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L27897)

```diff
-                         return bh.length > 0 ? Rh = [`${Vh("Studio shows each one after about")} ${sm} ${Vh("players send it")}: `, {
+                         return wK.length > 0 ? QK = [`${aK("Studio shows each one after about")} ${du} ${aK("players send it")}: `, {
```

#### 2427. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27899` → after: `L27899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L27899) · [Before (L27899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L27899)

```diff
-                         }] : "fewPlayers" === kh.kind && (Rh = [`${Vh("Studio can say why players leave after about")} ${Fm} ${Vh("players a week")}: `, {
+                         }] : "fewPlayers" === AK.kind && (QK = [`${aK("Studio can say why players leave after about")} ${Ou} ${aK("players a week")}: `, {
```

#### 2428. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27912` → after: `L27912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L27912) · [Before (L27912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L27912)

```diff
-                       }), Th = `${Bh.length} ${1===Bh.length?vh("event to log"):vh("events to log")}`;
+                       }), sK = `${iK.length} ${1===iK.length?VK("event to log"):VK("events to log")}`;
```

#### 2429. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27934` → after: `L27934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L27934) · [Before (L27934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L27934)

```diff
-                         }), 0 === Bh.length ? Wh : (0, Jh.jsxs)("details", {
+                         }), 0 === iK.length ? vK : (0, DK.jsxs)("details", {
```

#### 2430. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27991` → after: `L27991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L27991) · [Before (L27991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L27991)

```diff
-                                   className: `StudioAiJourneyVerdict StudioAiJourneyVerdict-${hh.verdict}`,
+                                   className: `StudioAiJourneyVerdict StudioAiJourneyVerdict-${KK.verdict}`,
```

#### 2431. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28003` → after: `L28003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28003) · [Before (L28003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28003)

```diff
-                             className: `StudioAiJourneyStep StudioAiJourneyStep-${hh.verdict}`,
+                             className: `StudioAiJourneyStep StudioAiJourneyStep-${KK.verdict}`,
```

#### 2432. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28090` → after: `L28090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28090) · [Before (L28090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28090)

```diff
-                       } = (0, th.D)(), [gh, Fh] = (0, xh.useState)(null), sh = null !== mh && function(hh) {
+                       } = (0, tK.C)(), [dK, fK] = (0, pK.useState)(null), eK = null !== uK && function(KK) {
```

#### 2433. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28110-L28111` → after: `L28110-L28111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28110-L28111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28110-L28111) · [Before (L28110-L28111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28110-L28111)

```diff
-                           for (const [, Bh] of(0, ek.i)(hh, fC, ek.o))
-                             if (!bh.has(`api.${Bh}`)) return !0;
+                           for (const [, iK] of(0, TA.e)(KK, sg, TA.m))
+                             if (!wK.has(`api.${iK}`)) return !0;
```

#### 2434. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28113` → after: `L28113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28113) · [Before (L28113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28113)

```diff
-                         }(vh, null !== fh && void 0 !== fh ? fh : new Set)), [vh, fh]);
+                         }(VK, null !== RK && void 0 !== RK ? RK : new Set)), [VK, RK]);
```

#### 2435. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28132` → after: `L28132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28132) · [Before (L28132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28132)

```diff
-                           journey: null !== Wh && void 0 !== Wh ? Wh : null,
+                           journey: null !== vK && void 0 !== vK ? vK : null,
```

#### 2436. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28159` → after: `L28159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28159) · [Before (L28159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28159)

```diff
-                           isCodeInPlaceOpen: null === Ch ? !0 === Hh : xH(Ch),
+                           isCodeInPlaceOpen: null === gK ? !0 === jK : aj(gK),
```

#### 2437. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28173` → after: `L28173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28173) · [Before (L28173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28173)

```diff
-                         hh.length > 0 && console.info(`The Studio AI answer cited ${hh.length} statistics Studio doesn't have, which are left out`, hh)
+                         KK.length > 0 && console.info(`The Studio AI answer cited ${KK.length} statistics Studio doesn't have, which are left out`, KK)
```

#### 2438. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28177` → after: `L28177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28177) · [Before (L28177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28177)

```diff
-                           children: 1 === yh ? Nh("Studio left out 1 idea that doesn't fit your game.") : `${Nh("Studio left out")} ${yh} ${Nh("ideas that don't fit your game")}.`
+                           children: 1 === mK ? OK("Studio left out 1 idea that doesn't fit your game.") : `${OK("Studio left out")} ${mK} ${OK("ideas that don't fit your game")}.`
```

#### 2439. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28186` → after: `L28186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28186) · [Before (L28186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28186)

```diff
-                         uh = null !== (bh = null !== Hh && void 0 !== Hh ? Hh : null === eh || void 0 === eh ? void 0 : eh.sections.some((hh => "fixFirst" === hh.key && hh.heading === kZ("fixFirst", !0)))) && void 0 !== bh && bh,
+                         BK = null !== (wK = null !== jK && void 0 !== jK ? jK : null === zK || void 0 === zK ? void 0 : zK.sections.some((KK => "fixFirst" === KK.key && KK.heading === rr("fixFirst", !0)))) && void 0 !== wK && wK,
```

#### 2440. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28193` → after: `L28193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28193) · [Before (L28193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28193)

```diff
-                         Bb = hh => 0 === hW(hh).length ? hh : bW(hh),
+                         iw = KK => 0 === nU(KK).length ? KK : BU(KK),
```

#### 2441. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28196` → after: `L28196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28196) · [Before (L28196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28196)

```diff
-                         kb = null !== (Bh = null === Vb || void 0 === Vb ? void 0 : Vb.nextChange) && void 0 !== Bh ? Bh : null,
+                         Aw = null !== (iK = null === aw || void 0 === aw ? void 0 : aw.nextChange) && void 0 !== iK ? iK : null,
```

#### 2442. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28209` → after: `L28209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28209) · [Before (L28209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28209)

```diff
-                       const vb = null !== Th && void 0 !== Th ? Th : [],
+                       const Vw = null !== sK && void 0 !== sK ? sK : [],
```

#### 2443. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28211` → after: `L28211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28211) · [Before (L28211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28211)

```diff
-                         Rb = null !== Gh && void 0 !== Gh ? Gh : eh,
+                         Qw = null !== SK && void 0 !== SK ? SK : zK,
```

#### 2444. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28213` → after: `L28213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28213) · [Before (L28213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28213)

```diff
-                         ob = void 0 === nb || nb === xb ? Vb : Et(Bb(nb.markdown)),
+                         Uw = void 0 === Ww || Ww === pw ? aw : Bt(iw(Ww.markdown)),
```

#### 2445. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28215` → after: `L28215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28215) · [Before (L28215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28215)

```diff
-                         Tb = null !== (Vh = null === ob || void 0 === ob ? void 0 : ob.nextChange) && void 0 !== Vh ? Vh : kb,
+                         sw = null !== (aK = null === Uw || void 0 === Uw ? void 0 : Uw.nextChange) && void 0 !== aK ? aK : Aw,
```

#### 2446. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28220` → after: `L28220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28220) · [Before (L28220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28220)

```diff
-                         tb = null === Yh ? [] : Xm(Yh, yY(`${eh.summary}\n${null!==(kh=null===xb||void 0===xb?void 0:xb.markdown)&&void 0!==kh?kh:""}`), Ch),
+                         tw = null === LK ? [] : tu(LK, ZL(`${zK.summary}\n${null!==(AK=null===pw||void 0===pw?void 0:pw.markdown)&&void 0!==AK?AK:""}`), gK),
```

#### 2447. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28231` → after: `L28231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28231) · [Before (L28231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28231)

```diff
-                         }(null !== Yh && void 0 !== Yh ? Yh : [], null !== Qh && void 0 !== Qh ? Qh : [], tb, yY(fb)) : [],
+                         }(null !== LK && void 0 !== LK ? LK : [], null !== HK && void 0 !== HK ? HK : [], tw, ZL(Rw)) : [],
```

#### 2448. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28239` → after: `L28239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28239) · [Before (L28239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28239)

```diff
-                         mb = null === Ih ? [] : pw(Ih, [...tb, ...Xb], `${fb}\n${function(hh,bh,Bh,xh,Vh,kh){if(null===hh||null===bh||!kh.isOlder)return"";const Oh=YK(hh,bh,Bh,kh.constantLines),vh=null===Oh?null:Yp(Oh,bh,xh);return null===vh?"":Kj("",Ip(vh,kh.t,Vh))}(kb,wh,oh,ph, … [truncated]
+                         Yw = null === CK ? [] : HY(CK, [...tw, ...Pw], `${Rw}\n${function(KK,wK,iK,pK,aK,AK){if(null===KK||null===wK||!AK.isOlder)return"";const XK=IP(KK,wK,iK,AK.constantLines),VK=null===XK?null:uN(XK,wK,pK);return null===VK?"":sy("",LN(VK,AK.t,aK))}(Aw,YK,UK,NK, … [truncated]
```

#### 2449. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28245-L28246` → after: `L28245-L28246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28245-L28246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28245-L28246) · [Before (L28245-L28246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28245-L28246)

```diff
-                             kh = new RegExp(`(?:${(0,jk.i)(hh.players)}|${Math.round(hh.players)})(?![\\d]|[,.]\\d|\\s*%)`),
-                             Oh = (0, ek.i)(bh, kh, (0, ek.n)("\\d,.")).length > 0;
+                             AK = new RegExp(`(?:${(0,mA.i)(KK.players)}|${Math.round(KK.players)})(?![\\d]|[,.]\\d|\\s*%)`),
+                             XK = (0, TA.e)(wK, AK, (0, TA.l)("\\d,.")).length > 0;
```

#### 2450. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28256` → after: `L28256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28256) · [Before (L28256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28256)

```diff
-                             parts: [`${Bh("Of the")} ${(0,jk.i)(hh.fromPlayers)} ${Bh("players who got to")} ${hh.step}, ${Vh} ${Bh("later had")} `, {
+                             parts: [`${iK("Of the")} ${(0,mA.i)(KK.fromPlayers)} ${iK("players who got to")} ${KK.step}, ${aK} ${iK("later had")} `, {
```

#### 2451. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28258` → after: `L28258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28258) · [Before (L28258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28258)

```diff
-                             }, ` ${Bh("this week")} `, xh]
+                             }, ` ${iK("this week")} `, pK]
```

#### 2452. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28262` → after: `L28262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28262) · [Before (L28262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28262)

```diff
-                             parts: [`${Bh("Of the")} ${(0,jk.i)(hh.fromPlayers)} ${Bh("players who reached")} ${hh.step}, ${Vh} ${Bh("later had")} `, {
+                             parts: [`${iK("Of the")} ${(0,mA.i)(KK.fromPlayers)} ${iK("players who reached")} ${KK.step}, ${aK} ${iK("later had")} `, {
```

#### 2453. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28264` → after: `L28264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28264) · [Before (L28264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28264)

```diff
-                             }, ` (${kh}%, ${Bh("past week")}) `, xh]
+                             }, ` (${AK}%, ${iK("past week")}) `, pK]
```

#### 2454. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28272` → after: `L28272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28272) · [Before (L28272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28272)

```diff
-                         Yb = [...Kb, ...(null !== (Oh = null === wb || void 0 === wb ? void 0 : wb.rows) && void 0 !== Oh ? Oh : []).map((hh => {
+                         Hw = [...uw, ...(null !== (XK = null === qw || void 0 === qw ? void 0 : qw.rows) && void 0 !== XK ? XK : []).map((KK => {
```

#### 2455. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28284` → after: `L28284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28284) · [Before (L28284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28284)

```diff
-                           return xh.slice(0, "young" === Bh ? zw : qw)
+                           return pK.slice(0, "young" === iK ? eY : fY)
```

#### 2456. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28307` → after: `L28307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28307) · [Before (L28307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28307)

```diff
-                           return null !== (Bh = hh.find((hh => !xh.includes(hh.eventType) && !EH(hh, bh)))) && void 0 !== Bh ? Bh : null
+                           return null !== (iK = KK.find((KK => !pK.includes(KK.eventType) && !Bj(KK, wK)))) && void 0 !== iK ? iK : null
```

#### 2457. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28321-L28322` → after: `L28321-L28322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28321-L28322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28321-L28322) · [Before (L28321-L28322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28321-L28322)

```diff
-                               const bh = [`${(0,jk.d)(hh.said)} ${Bh("in your description")}`],
-                                 vh = null === Oh.category ? "" : ` ${Bh("in")} ${Oh.category}`;
+                               const wK = [`${(0,mA.d)(KK.said)} ${iK("in your description")}`],
+                                 VK = null === XK.category ? "" : ` ${iK("in")} ${XK.category}`;
```

#### 2458. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28325` → after: `L28325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28325) · [Before (L28325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28325)

```diff
-                                 parts: [`${(0,jk.i)(Oh.players)} ${Bh("players got to")} ${Oh.step} ${kh}, ${Bh("of")} ${(0,jk.i)(Oh.first.players)} ${Bh("who got to")} ${Oh.first.name}${vh} `, Vh]
+                                 parts: [`${(0,mA.i)(XK.players)} ${iK("players got to")} ${XK.step} ${AK}, ${iK("of")} ${(0,mA.i)(XK.first.players)} ${iK("who got to")} ${XK.first.name}${VK} `, aK]
```

#### 2459. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28327` → after: `L28327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28327) · [Before (L28327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28327)

```diff
-                               const Zh = null === Oh.before ? "" : `, ${(0,jk.i)(Oh.before.players)} \u2192 ${(0,jk.i)(Oh.players)} ${Bh("from")} ${Oh.before.name}`;
+                               const rK = null === XK.before ? "" : `, ${(0,mA.i)(XK.before.players)} \u2192 ${(0,mA.i)(XK.players)} ${iK("from")} ${XK.before.name}`;
```

#### 2460. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28330` → after: `L28330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28330) · [Before (L28330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28330)

```diff
-                                 parts: [`${(0,jk.i)(Oh.players)} ${Bh("of the")} ${(0,jk.i)(Oh.first.players)} ${Bh("players who reached")} ${Oh.first.name} ${Bh("got to")} ${Oh.step}${Zh}${vh} (${kh}) `, Vh]
+                                 parts: [`${(0,mA.i)(XK.players)} ${iK("of the")} ${(0,mA.i)(XK.first.players)} ${iK("players who reached")} ${XK.first.name} ${iK("got to")} ${XK.step}${rK}${VK} (${AK}) `, aK]
```

#### 2461. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28334` → after: `L28334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28334) · [Before (L28334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28334)

```diff
-                               const bh = "" === Oh.category ? "" : ` ${Bh("in")} ${Oh.category}`,
+                               const wK = "" === XK.category ? "" : ` ${iK("in")} ${XK.category}`,
```

#### 2462. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28337-L28339` → after: `L28337-L28339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28337-L28339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28337-L28339) · [Before (L28337-L28339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28337-L28339)

```diff
-                                 label: [`${(0,jk.d)((0,jk.D)(Oh.death))} ${Bh("in your description")}`],
-                                 parts: [`${(0,jk.i)(Oh.count)} ${Bh("of the")} ${(0,jk.i)(Oh.total)} ${Bh("deaths")}${bh} ${kh} ${Bh("were")} `, {
-                                   code: `${hh.eventType}: ${Oh.death}`
+                                 label: [`${(0,mA.d)((0,mA.C)(XK.death))} ${iK("in your description")}`],
+                                 parts: [`${(0,mA.i)(XK.count)} ${iK("of the")} ${(0,mA.i)(XK.total)} ${iK("deaths")}${wK} ${AK} ${iK("were")} `, {
+                                   code: `${KK.eventType}: ${XK.death}`
```

#### 2463. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28344` → after: `L28344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28344) · [Before (L28344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28344)

```diff
-                               const bh = [`${(0,jk.d)(hh.saidAll.join(` ${Bh("and")} `))} ${Bh("in your description")}`],
+                               const wK = [`${(0,mA.d)(KK.saidAll.join(` ${iK("and")} `))} ${iK("in your description")}`],
```

#### 2464. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28350` → after: `L28350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28350) · [Before (L28350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28350)

```diff
-                                   return `${""===kh?hh.eventType:kh}: ${(0,jk.i)(Oh)}${0===Vh||xh?` ${Bh("players")}`:""}`
+                                   return `${""===AK?KK.eventType:AK}: ${(0,mA.i)(XK)}${0===aK||pK?` ${iK("players")}`:""}`
```

#### 2465. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28356` → after: `L28356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28356) · [Before (L28356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28356)

```diff
-                                 } = Oh.values[0], Rh = xh ? `${(0,jk.i)(Zh)} ${Bh("players so far")}` : `${(0,jk.i)(Zh)} ${Bh("players sent it")} ${kh}`, nh = "" === vh ? hh.eventType : `${hh.eventType}: ${vh}`;
+                                 } = XK.values[0], QK = pK ? `${(0,mA.i)(rK)} ${iK("players so far")}` : `${(0,mA.i)(rK)} ${iK("players sent it")} ${AK}`, WK = "" === VK ? KK.eventType : `${KK.eventType}: ${VK}`;
```

#### 2466. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28359` → after: `L28359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28359) · [Before (L28359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28359)

```diff
-                                   parts: [`${Bh("your")} `, {
+                                   parts: [`${iK("your")} `, {
```

#### 2467. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28361` → after: `L28361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28361) · [Before (L28361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28361)

```diff
-                                   }, ` ${Bh("event")}: ${Rh} `, Vh]
+                                   }, ` ${iK("event")}: ${QK} `, aK]
```

#### 2468. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28366` → after: `L28366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28366) · [Before (L28366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28366)

```diff
-                                 parts: [`${Bh("your")} `, {
+                                 parts: [`${iK("your")} `, {
```

#### 2469. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28368` → after: `L28368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28368) · [Before (L28368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28368)

```diff
-                                 }, ` ${Bh("event")}: ${vh.join(", ")} (${kh}) `, Vh]
+                                 }, ` ${iK("event")}: ${VK.join(", ")} (${AK}) `, aK]
```

#### 2470. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28391` → after: `L28391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28391) · [Before (L28391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28391)

```diff
-                           return "young" !== xh && ("noEvents" === hh.thin.kind ? bh.length > 0 || Bh : "medium" !== xh)
+                           return "young" !== pK && ("noEvents" === KK.thin.kind ? wK.length > 0 || iK : "medium" !== pK)
```

#### 2471. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28405` → after: `L28405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28405) · [Before (L28405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28405)

```diff
-                             className: `StudioAiAnswerSection StudioAiAnswerSection-${hh.key}`,
+                             className: `StudioAiAnswerSection StudioAiAnswerSection-${KK.key}`,
```

#### 2472. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28472` → after: `L28472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28472) · [Before (L28472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28472)

```diff
-                             then: null !== (Ab = null === Pb || void 0 === Pb ? void 0 : Pb.idea) && void 0 !== Ab ? Ab : null,
+                             then: null !== (lw = null === Gw || void 0 === Gw ? void 0 : Gw.idea) && void 0 !== lw ? lw : null,
```

#### 2473. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28474` → after: `L28474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28474) · [Before (L28474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28474)

```diff
-                           }, null !== hb && void 0 !== hb ? hb : ""), null !== Wb && void 0 !== Wb ? Wb : Vb.rest)
+                           }, null !== Kw && void 0 !== Kw ? Kw : ""), null !== vw && void 0 !== vw ? vw : aw.rest)
```

#### 2474. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28525-L28528` → after: `L28525-L28528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28525-L28528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28525-L28528) · [Before (L28525-L28528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28525-L28528)

```diff
-                     var pj = Bh(395),
-                       dj = Bh(1473),
-                       Ij = Bh(10143),
-                       Jj = Bh(1391);
+                     var gy = iK(414),
+                       Iy = iK(1505),
+                       Ly = iK(10407),
+                       Hy = iK(1403);
```

#### 2475. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28536` → after: `L28536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28536) · [Before (L28536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28536)

```diff
-                           const Vh = (0, hZ.k)(Sj, bh);
+                           const aK = (0, pr.j)(hy, wK);
```

#### 2476. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28540` → after: `L28540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28540) · [Before (L28540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28540)

```diff
-                             } = await Xh.c.getStudioAiGameServer(this.userContext, Vh.signal);
+                             } = await cK.e.getStudioAiGameServer(this.userContext, aK.signal);
```

#### 2477. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28545-L28546` → after: `L28545-L28546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28545-L28546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28545-L28546) · [Before (L28545-L28546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28545-L28546)

```diff
-                             if (bh.aborted) throw (0, hZ.i)(bh);
-                             if (xh >= 1 || Vh.signal.aborted || Bh instanceof pj.d && 435 === Bh.httpCode) return console.warn("Studio AI: the game server couldn't answer", Bh), {
+                             if (wK.aborted) throw (0, pr.g)(wK);
+                             if (pK >= 1 || aK.signal.aborted || iK instanceof gy.b && 435 === iK.httpCode) return console.warn("Studio AI: the game server couldn't answer", iK), {
```

#### 2478. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28559` → after: `L28559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28559) · [Before (L28559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28559)

```diff
-                         const Bh = (0, hZ.k)(Sj, bh);
+                         const iK = (0, pr.j)(hy, wK);
```

#### 2479. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28563` → after: `L28563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28563) · [Before (L28563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28563)

```diff
-                           if (bh.aborted) throw (0, hZ.i)(bh);
+                           if (wK.aborted) throw (0, pr.g)(wK);
```

#### 2480. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28572-L28574` → after: `L28572-L28574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28572-L28574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28572-L28574) · [Before (L28572-L28574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28572-L28574)

```diff
-                         const Vh = dj.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Ij.h.hostFor(hh));
-                         if (Vh.isError()) throw new Error(`Studio AI: ${Vh.asError().message}`);
-                         const kh = `${dj.clientSideServerUrls.getHttpUrlFromWebSocketUrl(Vh.getValue())}/studio-ai/ask`,
+                         const aK = Iy.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Ly.g.hostFor(KK));
+                         if (aK.isError()) throw new Error(`Studio AI: ${aK.asError().message}`);
+                         const AK = `${Iy.clientSideServerUrls.getHttpUrlFromWebSocketUrl(aK.getValue())}/studio-ai/ask`,
```

#### 2481. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28592` → after: `L28592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28592) · [Before (L28592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28592)

```diff
-                         return Dh.e.getGameStats(this.userContext, hh, "all")
+                         return xK.c.getGameStats(this.userContext, KK, "all")
```

#### 2482. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28595` → after: `L28595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28595) · [Before (L28595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28595)

```diff
-                         return Dh.e.getCustomGameBaseline(this.userContext, "all")
+                         return xK.c.getCustomGameBaseline(this.userContext, "all")
```

#### 2483. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28598` → after: `L28598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28598) · [Before (L28598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28598)

```diff
-                         return Dh.e.getGameCcu(this.userContext, hh, bh, "all")
+                         return xK.c.getGameCcu(this.userContext, KK, wK, "all")
```

#### 2484. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28601` → after: `L28601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28601) · [Before (L28601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28601)

```diff
-                         return Dh.e.getGameCustomEvents(this.userContext, hh)
+                         return xK.c.getGameCustomEvents(this.userContext, KK)
```

#### 2485. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28604` → after: `L28604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28604) · [Before (L28604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28604)

```diff
-                         return Dh.e.getGameCustomEventsPlayerTotals(this.userContext, hh)
+                         return xK.c.getGameCustomEventsPlayerTotals(this.userContext, KK)
```

#### 2486. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28607` → after: `L28607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28607) · [Before (L28607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28607)

```diff
-                         return Dh.e.getGameEventValues(this.userContext, hh)
+                         return xK.c.getGameEventValues(this.userContext, KK)
```

#### 2487. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28610` → after: `L28610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28610) · [Before (L28610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28610)

```diff
-                         return Dh.e.getGamePlayerEventValues(this.userContext, hh)
+                         return xK.c.getGamePlayerEventValues(this.userContext, KK)
```

#### 2488. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28613` → after: `L28613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28613) · [Before (L28613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28613)

```diff
-                         return Dh.e.getGamePlayerHeatmap(this.userContext, hh)
+                         return xK.c.getGamePlayerHeatmap(this.userContext, KK)
```

#### 2489. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28616` → after: `L28616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28616) · [Before (L28616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28616)

```diff
-                         return Dh.e.getGameEventHeatmaps(this.userContext, hh, bh)
+                         return xK.c.getGameEventHeatmaps(this.userContext, KK, wK)
```

#### 2490. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28619` → after: `L28619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28619) · [Before (L28619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28619)

```diff
-                         return Dh.e.getGameEventPairCounts(this.userContext, hh)
+                         return xK.c.getGameEventPairCounts(this.userContext, KK)
```

#### 2491. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28622` → after: `L28622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28622) · [Before (L28622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28622)

```diff
-                         return Dh.e.getGameEventFlow(this.userContext, hh)
+                         return xK.c.getGameEventFlow(this.userContext, KK)
```

#### 2492. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28625` → after: `L28625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28625) · [Before (L28625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28625)

```diff
-                         return Dh.e.getGameWorldCodeDigest(this.userContext, hh)
+                         return xK.c.getGameWorldCodeDigest(this.userContext, KK)
```

#### 2493. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28634` → after: `L28634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28634) · [Before (L28634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28634)

```diff
-                         return console.error(`The Studio AI export couldn't load ${bh}`, xh), hh.push(bh), null
+                         return console.error(`The Studio AI export couldn't load ${wK}`, pK), KK.push(wK), null
```

#### 2494. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28711-L28712` → after: `L28711-L28712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28711-L28712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28711-L28712) · [Before (L28711-L28712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28711-L28712)

```diff
-                           const Oh = null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.playerCount) && void 0 !== bh ? bh : null,
-                             vh = null !== (Bh = null === kh || void 0 === kh ? void 0 : kh.playerCount) && void 0 !== Bh ? Bh : null;
+                           const XK = null !== (wK = null === aK || void 0 === aK ? void 0 : aK.playerCount) && void 0 !== wK ? wK : null,
+                             VK = null !== (iK = null === AK || void 0 === AK ? void 0 : AK.playerCount) && void 0 !== iK ? iK : null;
```

#### 2495. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28738` → after: `L28738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28738) · [Before (L28738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28738)

```diff
-                             events: null !== (xh = null === vh || void 0 === vh ? void 0 : vh.events) && void 0 !== xh ? xh : []
+                             events: null !== (pK = null === VK || void 0 === VK ? void 0 : VK.events) && void 0 !== pK ? pK : []
```

#### 2496. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28741` → after: `L28741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28741) · [Before (L28741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28741)

```diff
-                       return kh.length > 0 && hh.push(1 === kh.length ? kh[0] : `event heatmaps in ${kh.length} game categories`), Oh
+                       return AK.length > 0 && KK.push(1 === AK.length ? AK[0] : `event heatmaps in ${AK.length} game categories`), XK
```

#### 2497. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28772` → after: `L28772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28772) · [Before (L28772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28772)

```diff
-                       if (null === (0, vh.k)(Vh)) return null;
+                       if (null === (0, VK.e)(aK)) return null;
```

#### 2498. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28774` → after: `L28774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28774) · [Before (L28774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28774)

```diff
-                       return null !== kh && null === kh.digest && "isMissing" in kh && !0 === kh.isMissing && hh.push(vW), null !== (xh = null === kh || void 0 === kh ? void 0 : kh.digest) && void 0 !== xh ? xh : null
+                       return null !== AK && null === AK.digest && "isMissing" in AK && !0 === AK.isMissing && KK.push(Av), null !== (pK = null === AK || void 0 === AK ? void 0 : AK.digest) && void 0 !== pK ? pK : null
```

#### 2499. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28776` → after: `L28776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28776) · [Before (L28776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28776)

```diff
-                     var Gj = Bh(10157);
+                     var Fy = iK(10426);
```

#### 2500. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28794` → after: `L28794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28794) · [Before (L28794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28794)

```diff
-                       } = (0, th.D)(), [fh, Xh] = (0, xh.useState)(!0), [Kh, mh] = (0, xh.useState)(!1), wh = Kh || fh, Ch = (0, xh.useRef)(null), ih = null === Bh;
+                       } = (0, tK.C)(), [RK, cK] = (0, pK.useState)(!0), [PK, uK] = (0, pK.useState)(!1), YK = PK || RK, gK = (0, pK.useRef)(null), IK = null === iK;
```

#### 2501. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28806` → after: `L28806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28806) · [Before (L28806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28806)

```diff
-                       }), [Bh, Wh]), (0, Jh.jsxs)(Kb.c, {
+                       }), [iK, vK]), (0, DK.jsxs)(uw.d, {
```

#### 2502. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28862` → after: `L28862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28862) · [Before (L28862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28862)

```diff
-                         if (bh.aborted) return void xh((0, hZ.i)(bh));
+                         if (wK.aborted) return void pK((0, pr.g)(wK));
```

#### 2503. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28864` → after: `L28864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28864) · [Before (L28864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28864)

```diff
-                             clearTimeout(kh), xh((0, hZ.i)(bh))
+                             clearTimeout(AK), pK((0, pr.g)(wK))
```

#### 2504. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28883` → after: `L28883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28883) · [Before (L28883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28883)

```diff
-                       return `${hh.ageBand}|${hh.gameTier}`
+                       return `${KK.ageBand}|${KK.gameTier}`
```

#### 2505. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28904` → after: `L28904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28904) · [Before (L28904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28904)

```diff
-                       } = (0, th.D)(), {
+                       } = (0, tK.C)(), {
```

#### 2506. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28907` → after: `L28907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28907) · [Before (L28907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28907)

```diff
-                       } = (0, fh.e)(), [oh, Wh] = (0, xh.useState)(null), [Th, Hh] = (0, xh.useState)(null), [Xh, Kh] = (0, xh.useState)(null), [mh, Ch] = (0, xh.useState)(null), [ih, Yh] = (0, xh.useState)("asking"), [Qh, Lh] = (0, xh.useState)(0), ph = (0, xh.useRef)(null), dh  … [truncated]
+                       } = (0, RK.c)(), [UK, vK] = (0, pK.useState)(null), [sK, jK] = (0, pK.useState)(null), [cK, PK] = (0, pK.useState)(null), [uK, gK] = (0, pK.useState)(null), [IK, LK] = (0, pK.useState)("asking"), [HK, hK] = (0, pK.useState)(0), NK = (0, pK.useRef)(null), bK  … [truncated]
```

#### 2507. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28932` → after: `L28932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28932) · [Before (L28932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28932)

```diff
-                         }(new Nj(Rh), gh, bh.edges.length > 0 ? bh : null).then((bh => {
+                         }(new by(QK), dK, wK.edges.length > 0 ? wK : null).then((wK => {
```

#### 2508. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28949` → after: `L28949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28949) · [Before (L28949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28949)

```diff
-                         sh = null !== Th && void 0 !== Th ? Th : Fh,
+                         eK = null !== sK && void 0 !== sK ? sK : fK,
```

#### 2509. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28959` → after: `L28959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28959) · [Before (L28959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28959)

```diff
-                             worldCode: null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.worldCode) && void 0 !== Bh ? Bh : null,
+                             worldCode: null !== (iK = null === KK || void 0 === KK ? void 0 : KK.worldCode) && void 0 !== iK ? iK : null,
```

#### 2510. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28964` → after: `L28964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28964) · [Before (L28964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28964)

```diff
-                             weeklyPlayers: null !== (xh = null === hh || void 0 === hh || null === (Vh = hh.stats) || void 0 === Vh ? void 0 : Vh.rankingWindow.uniquePlayers) && void 0 !== xh ? xh : null,
+                             weeklyPlayers: null !== (pK = null === KK || void 0 === KK || null === (aK = KK.stats) || void 0 === aK ? void 0 : aK.rankingWindow.uniquePlayers) && void 0 !== pK ? pK : null,
```

#### 2511. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28976` → after: `L28976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28976) · [Before (L28976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28976)

```diff
-                           return JSON.stringify([PT, hh.gameAnalyticsId, hh.name, null !== (Bh = hh.genre) && void 0 !== Bh ? Bh : null, null !== (xh = hh.description) && void 0 !== xh ? xh : null, hh.gameUpdatedAt, null === hh.ranks, null !== bh && void 0 !== bh ? bh : "estimate … [truncated]
+                           return JSON.stringify([Gs, KK.gameAnalyticsId, KK.name, null !== (iK = KK.genre) && void 0 !== iK ? iK : null, null !== (pK = KK.description) && void 0 !== pK ? pK : null, KK.gameUpdatedAt, null === KK.ranks, null !== wK && void 0 !== wK ? wK : "estimate … [truncated]
```

#### 2512. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28982` → after: `L28982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28982) · [Before (L28982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28982)

```diff
-                           Vh = null !== (hh = null === xh || void 0 === xh ? void 0 : xh.ageBand) && void 0 !== hh ? hh : null,
+                           aK = null !== (KK = null === pK || void 0 === pK ? void 0 : pK.ageBand) && void 0 !== KK ? KK : null,
```

#### 2513. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28984` → after: `L28984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28984) · [Before (L28984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28984)

```diff
-                           Oh = void 0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.numbersKey) && Bh.numbersKey === Dh ? ch : null;
+                           XK = void 0 !== (null === iK || void 0 === iK ? void 0 : iK.numbersKey) && iK.numbersKey === xK ? ZK : null;
```

#### 2514. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28987` → after: `L28987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28987) · [Before (L28987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28987)

```diff
-                             trackLines: null !== (bh = Bh.trackLines) && void 0 !== bh ? bh : null,
+                             trackLines: null !== (wK = iK.trackLines) && void 0 !== wK ? wK : null,
```

#### 2515. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28997` → after: `L28997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L28997) · [Before (L28997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L28997)

```diff
-                           }) ? Bh : null;
+                           }) ? iK : null;
```

#### 2516. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29016` → after: `L29016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29016) · [Before (L29016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29016)

```diff
-                             trackLines: null !== (Bh = hh.trackLines) && void 0 !== Bh ? Bh : null,
+                             trackLines: null !== (iK = KK.trackLines) && void 0 !== iK ? iK : null,
```

#### 2517. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29022` → after: `L29022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29022) · [Before (L29022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29022)

```diff
-                           })) : console.warn(`Studio AI couldn't repair its answer (${Vh.outcome}), so the first one stays`) : SH(Gh)
+                           })) : console.warn(`Studio AI couldn't repair its answer (${aK.outcome}), so the first one stays`) : Mj(SK)
```

#### 2518. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29048` → after: `L29048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29048) · [Before (L29048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29048)

```diff
-                               console.warn(`Studio AI couldn't answer (${bh.outcome}), so it will ask again in a minute`), await Mj(Pj, nh.signal)
+                               console.warn(`Studio AI couldn't answer (${wK.outcome}), so it will ask again in a minute`), await my(xy, WK.signal)
```

#### 2519. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29058` → after: `L29058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29058) · [Before (L29058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29058)

```diff
-                       const yh = null !== (bh = null === Xh || void 0 === Xh ? void 0 : Xh.text) && void 0 !== bh ? bh : null;
+                       const mK = null !== (wK = null === cK || void 0 === cK ? void 0 : cK.text) && void 0 !== wK ? wK : null;
```

#### 2520. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29062` → after: `L29062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29062) · [Before (L29062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29062)

```diff
-                       const Ph = hh => `${Zh(kH[hh.ageBand])}, ${Zh(vH.get(hh.gameTier))}`,
+                       const TK = KK => `${rK(Xj[KK.ageBand])}, ${rK(rj.get(KK.gameTier))}`,
```

#### 2521. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29071` → after: `L29071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29071) · [Before (L29071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29071)

```diff
-                             label: xh ? `${Ph(Bh)} (${Zh("estimate")})` : Ph(Bh)
+                             label: pK ? `${TK(iK)} (${rK("estimate")})` : TK(iK)
```

#### 2522. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29086` → after: `L29086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29086) · [Before (L29086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29086)

```diff
-                         text: null !== (Bh = null === Xh || void 0 === Xh ? void 0 : Xh.text) && void 0 !== Bh ? Bh : null,
+                         text: null !== (iK = null === cK || void 0 === cK ? void 0 : cK.text) && void 0 !== iK ? iK : null,
```

#### 2523. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29091` → after: `L29091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29091) · [Before (L29091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29091)

```diff
-                             trackLines: null !== (Bh = null === Xh || void 0 === Xh ? void 0 : Xh.trackLines) && void 0 !== Bh ? Bh : null,
+                             trackLines: null !== (iK = null === cK || void 0 === cK ? void 0 : cK.trackLines) && void 0 !== iK ? iK : null,
```

#### 2524. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29094-L29096` → after: `L29094-L29096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29094-L29096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29094-L29096) · [Before (L29094-L29096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29094-L29096)

```diff
-                             ageBand: null !== (xh = null === sh || void 0 === sh ? void 0 : sh.ageBand) && void 0 !== xh ? xh : null,
-                             checkedNumbers: null !== (Vh = null === Xh || void 0 === Xh || null === (kh = Xh.checks) || void 0 === kh ? void 0 : kh.checkedNumbers) && void 0 !== Vh ? Vh : null,
-                             numberFacts: null !== (vh = null === Xh || void 0 === Xh || null === (Zh = Xh.checks) || void 0 === Zh ? void 0 : Zh.numberFacts) && void 0 !== vh ? vh : null,
+                             ageBand: null !== (pK = null === eK || void 0 === eK ? void 0 : eK.ageBand) && void 0 !== pK ? pK : null,
+                             checkedNumbers: null !== (aK = null === cK || void 0 === cK || null === (AK = cK.checks) || void 0 === AK ? void 0 : AK.checkedNumbers) && void 0 !== aK ? aK : null,
+                             numberFacts: null !== (VK = null === cK || void 0 === cK || null === (rK = cK.checks) || void 0 === rK ? void 0 : rK.numberFacts) && void 0 !== VK ? VK : null,
```

#### 2525. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29132` → after: `L29132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29132) · [Before (L29132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29132)

```diff
-                             children: (0, Jh.jsx)(uh.e, {
+                             children: (0, DK.jsx)(BK.d, {
```

#### 2526. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29134` → after: `L29134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29134) · [Before (L29134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29134)

```diff
-                               value: null === sh ? Uh : rh.find((hh => hh.value === uj(sh))),
+                               value: null === eK ? EK : GK.find((KK => KK.value === Gy(eK))),
```

#### 2527. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29149` → after: `L29149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29149) · [Before (L29149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29149)

```diff
-                               }), `${eh} - AI prompts.zip`)
+                               }), `${zK} - AI prompts.zip`)
```

#### 2528. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29161` → after: `L29161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29161) · [Before (L29161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29161)

```diff
-                               }), `${eh} - AI prompt.md`), (0, bZ.j)(hh).then((() => {
+                               }), `${zK} - AI prompt.md`), (0, ar.h)(KK).then((() => {
```

#### 2529. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29171-L29173` → after: `L29171-L29173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29171-L29173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29171-L29173) · [Before (L29171-L29173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29171-L29173)

```diff
-                     var Be = Bh(2941),
-                       xe = Bh(8498),
-                       Ve = Bh(2007);
+                     var ly = iK(3060),
+                       ny = iK(8741),
+                       By = iK(2060);
```

#### 2530. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29216` → after: `L29216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29216) · [Before (L29216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29216)

```diff
-                       } = (0, th.D)(), {
+                       } = (0, tK.C)(), {
```

#### 2531. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29219` → after: `L29219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29219) · [Before (L29219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29219)

```diff
-                       } = (0, fh.e)(), [Rh, nh] = (0, xh.useState)(!1), [oh, Wh] = (0, xh.useState)(""), [Th, Kh] = (0, xh.useState)(""), [mh, Yh] = (0, xh.useState)(null), [Qh, Lh] = (0, xh.useState)(!1), ph = (0, xh.useRef)(null), Ih = (0, xh.useRef)(null), Sh = (0, xh.useRef)( … [truncated]
+                       } = (0, RK.c)(), [QK, WK] = (0, pK.useState)(!1), [UK, vK] = (0, pK.useState)(""), [sK, PK] = (0, pK.useState)(""), [uK, LK] = (0, pK.useState)(null), [HK, hK] = (0, pK.useState)(!1), NK = (0, pK.useRef)(null), CK = (0, pK.useRef)(null), JK = (0, pK.useRef)( … [truncated]
```

#### 2532. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29234` → after: `L29234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29234) · [Before (L29234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29234)

```diff
-                         Sh.current = hh, Lh(!1), Xh.c.getPublishedGamePreviews(Oh, {
+                         JK.current = KK, hK(!1), cK.e.getPublishedGamePreviews(XK, {
```

#### 2533. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29244` → after: `L29244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29244) · [Before (L29244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29244)

```diff
-                           firstPartyGameNames: ah ? Hh.e : void 0
+                           firstPartyGameNames: MK ? jK.b : void 0
```

#### 2534. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29255-L29257` → after: `L29255-L29257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29255-L29257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29255-L29257) · [Before (L29255-L29257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29255-L29257)

```diff
-                               gameAnalyticsId: (0, vh.i)(Bh, !0),
-                               name: (0, Ve.k)(Bh, bh),
-                               thumbnail: (0, Jh.jsx)(xe.e, {
+                               gameAnalyticsId: (0, VK.d)(iK, !0),
+                               name: (0, By.r)(iK, wK),
+                               thumbnail: (0, DK.jsx)(ny.c, {
```

#### 2535. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29266` → after: `L29266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29266) · [Before (L29266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29266)

```diff
-                             gameAnalyticsId: (0, vh.e)(Bh.schematicId),
+                             gameAnalyticsId: (0, VK.c)(iK.schematicId),
```

#### 2536. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29268` → after: `L29268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29268) · [Before (L29268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29268)

```diff
-                             thumbnail: (0, Jh.jsx)(ih.c, {
+                             thumbnail: (0, DK.jsx)(IK.d, {
```

#### 2537. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29297` → after: `L29297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29297) · [Before (L29297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29297)

```diff
-                         }), Rh && (0, Jh.jsxs)(Kb.c, {
+                         }), QK && (0, DK.jsxs)(uw.d, {
```

#### 2538. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29315` → after: `L29315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29315) · [Before (L29315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29315)

```diff
-                             }), (0, Jh.jsx)(dh.b, {
+                             }), (0, DK.jsx)(bK.d, {
```

#### 2539. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29325` → after: `L29325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29325) · [Before (L29325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29325)

```diff
-                               children: (0, Jh.jsx)(Ch.c, {
+                               children: (0, DK.jsx)(gK.e, {
```

#### 2540. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29365-L29366` → after: `L29365-L29366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29365-L29366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29365-L29366) · [Before (L29365-L29366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29365-L29366)

```diff
-                       } = (0, th.D)(), Zh = function(hh) {
-                         return FB.c.map((bh => ({
+                       } = (0, tK.C)(), rK = function(KK) {
+                         return Fi.e.map((wK => ({
```

#### 2541. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29388` → after: `L29388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29388) · [Before (L29388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29388)

```diff
-                           }), (0, Jh.jsx)(uh.e, {
+                           }), (0, DK.jsx)(BK.d, {
```

#### 2542. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29402-L29406` → after: `L29402-L29406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29402-L29406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29402-L29406) · [Before (L29402-L29406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29402-L29406)

```diff
-                     var ne = Bh(5157),
-                       oe = Bh(5160),
-                       We = Bh(5216),
-                       Te = Bh(10163),
-                       He = Bh(6187);
+                     var Az = iK(5300),
+                       Xz = iK(5309),
+                       Vz = iK(5368),
+                       rz = iK(10429),
+                       Qz = iK(6349);
```

#### 2543. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29420` → after: `L29420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29420) · [Before (L29420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29420)

```diff
-                       return Bh >= 1 ? `${Bh} day${1===Bh?"":"s"}` : bh >= 1 ? `${bh} hour${1===bh?"":"s"}` : "less than an hour"
+                       return iK >= 1 ? `${iK} day${1===iK?"":"s"}` : wK >= 1 ? `${wK} hour${1===wK?"":"s"}` : "less than an hour"
```

#### 2544. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29433` → after: `L29433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29433) · [Before (L29433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29433)

```diff
-                       } = (0, th.D)(), {
+                       } = (0, tK.C)(), {
```

#### 2545. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29436` → after: `L29436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29436) · [Before (L29436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29436)

```diff
-                       } = (0, Te.f)(), [Th, Hh] = (0, xh.useState)(null), [fh, Kh] = (0, xh.useState)(!1);
+                       } = (0, rz.g)(), [sK, jK] = (0, pK.useState)(null), [RK, PK] = (0, pK.useState)(!1);
```

#### 2546. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29438` → after: `L29438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29438) · [Before (L29438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29438)

```diff
-                       const mh = (0, ne.C)();
+                       const uK = (0, Az.B)();
```

#### 2547. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29441` → after: `L29441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29441) · [Before (L29441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29441)

```diff
-                         return Xh.c.getGameBoostStatus(Rh).then((bh => {
+                         return cK.e.getGameBoostStatus(QK).then((wK => {
```

#### 2548. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29449-L29450` → after: `L29449-L29450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29449-L29450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29449-L29450) · [Before (L29449-L29450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29449-L29450)

```diff
-                       const Ch = null !== (bh = null === Th || void 0 === Th ? void 0 : Th.activeBoost) && void 0 !== bh ? bh : null,
-                         ih = (null === Ch || void 0 === Ch ? void 0 : Ch.schematicId) === kh && Ch.endsAt > mh ? Ch : null,
+                       const gK = null !== (wK = null === sK || void 0 === sK ? void 0 : sK.activeBoost) && void 0 !== wK ? wK : null,
+                         IK = (null === gK || void 0 === gK ? void 0 : gK.schematicId) === AK && gK.endsAt > uK ? gK : null,
```

#### 2549. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29452` → after: `L29452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29452) · [Before (L29452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29452)

```diff
-                       if ((0, oe.i)(null !== Ch), (0, He.c)(te, Yh), !vh) return null;
+                       if ((0, Xz.g)(null !== gK), (0, Qz.e)(Wz, LK), !VK) return null;
```

#### 2550. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29454` → after: `L29454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29454) · [Before (L29454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29454)

```diff
-                       if (null === Th) return (0, Jh.jsxs)(Kb.c, {
+                       if (null === sK) return (0, DK.jsxs)(uw.d, {
```

#### 2551. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29479` → after: `L29479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29479) · [Before (L29479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29479)

```diff
-                         }), (0, Jh.jsxs)(wh.c, {
+                         }), (0, DK.jsxs)(YK.f, {
```

#### 2552. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29493` → after: `L29493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29493) · [Before (L29493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29493)

```diff
-                               subtitle: null !== (bh = null === hh || void 0 === hh ? void 0 : hh.errorMessageForUser) && void 0 !== bh ? bh : ""
+                               subtitle: null !== (wK = null === KK || void 0 === KK ? void 0 : KK.errorMessageForUser) && void 0 !== wK ? wK : ""
```

#### 2553. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29502-L29503` → after: `L29502-L29503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29502-L29503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29502-L29503) · [Before (L29502-L29503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29502-L29503)

```diff
-                         Sh = null !== (Vh = null === Zh || void 0 === Zh ? void 0 : Zh.rows.filter((hh => !hh.passed))) && void 0 !== Vh ? Vh : [];
-                       return (0, Jh.jsxs)(Kb.c, {
+                         JK = null !== (aK = null === rK || void 0 === rK ? void 0 : rK.rows.filter((KK => !KK.passed))) && void 0 !== aK ? aK : [];
+                       return (0, DK.jsxs)(uw.d, {
```

#### 2554. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29554` → after: `L29554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29554) · [Before (L29554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29554)

```diff
-                         }), null === ih && (0, Jh.jsx)(jh.f, {
+                         }), null === IK && (0, DK.jsx)(yK.d, {
```

#### 2555. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29569` → after: `L29569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29569) · [Before (L29569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29569)

```diff
-                                 children: null === Bh ? bh : `${bh}: ${Bh}`
+                                 children: null === iK ? wK : `${wK}: ${iK}`
```

#### 2556. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29573` → after: `L29573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29573) · [Before (L29573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29573)

```diff
-                           children: (0, Jh.jsxs)(wh.c, {
+                           children: (0, DK.jsxs)(YK.f, {
```

#### 2557. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29590` → after: `L29590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29590) · [Before (L29590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29590)

```diff
-                                 !0 === hh && Lh(Xh.c.startGameBoost(Rh, kh))
+                                 !0 === KK && hK(cK.e.startGameBoost(QK, AK))
```

#### 2558. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29608` → after: `L29608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29608) · [Before (L29608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29608)

```diff
-                               !0 === hh && Lh(Xh.c.stopGameBoost(Rh, kh))
+                               !0 === KK && hK(cK.e.stopGameBoost(QK, AK))
```

#### 2559. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29615-L29620` → after: `L29615-L29620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29615-L29620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29615-L29620) · [Before (L29615-L29620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29615-L29620)

```diff
-                     var me = Bh(10166);
-                     var we = Bh(10168),
-                       le = Bh(7734),
-                       Ce = Bh(7769),
-                       ie = Bh(10170);
-                     const Ye = (0, xh.lazy)((() => Promise.all([Bh.e(340), Bh.e(339)]).then((() => Bh(44289))))),
+                     var jz = iK(10438);
+                     var tz = iK(10443),
+                       Rz = iK(7967),
+                       cz = iK(7992),
+                       Pz = iK(10449);
+                     const uz = (0, pK.lazy)((() => Promise.all([iK.e(340), iK.e(339)]).then((() => iK(44314))))),
```

#### 2560. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29634` → after: `L29634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29634) · [Before (L29634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29634)

```diff
-                       } = (0, th.D)(), [Zh, Rh] = (0, Nh.l)(), nh = (0, Ce.n)();
+                       } = (0, tK.C)(), [rK, QK] = (0, OK.o)(), WK = (0, cz.n)();
```

#### 2561. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29636` → after: `L29636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29636) · [Before (L29636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29636)

```diff
-                         Bh && le.b.startNow()
+                         iK && Rz.e.startNow()
```

#### 2562. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29638` → after: `L29638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29638) · [Before (L29638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29638)

```diff
-                       const [oh] = (0, xh.useState)((() => (0, Ce.d)() || "replays" === Zh.get(Qe))), [Wh] = (0, xh.useState)((() => null !== Zh.get(Qe))), [Th, Hh] = (0, xh.useState)(null);
+                       const [UK] = (0, pK.useState)((() => (0, cz.g)() || "replays" === rK.get(Yz))), [vK] = (0, pK.useState)((() => null !== rK.get(Yz))), [sK, jK] = (0, pK.useState)(null);
```

#### 2563. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29657` → after: `L29657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29657) · [Before (L29657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29657)

```diff
-                       const fh = (0, Ce.c)(Bh, nh, oh),
+                       const RK = (0, cz.e)(iK, WK, UK),
```

#### 2564. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29660` → after: `L29660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29660) · [Before (L29660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29660)

```diff
-                           return "manage" === hh || "customEvents" === hh || "replays" === hh && bh || "monetise" === hh && Bh ? hh : Le
+                           return "manage" === KK || "customEvents" === KK || "replays" === KK && wK || "monetise" === KK && iK ? KK : qz
```

#### 2565. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29665` → after: `L29665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29665) · [Before (L29665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29665)

```diff
-                           (0, Nh.j)(bh, Qe, hh === Le ? null : hh)
+                           (0, OK.k)(wK, Yz, KK === qz ? null : KK)
```

#### 2566. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29670` → after: `L29670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29670) · [Before (L29670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29670)

```diff
-                           (0, Nh.j)(bh, Qe, "replays"), (0, Nh.j)(bh, ie.N.endedAt, (0, ie.h)(hh)), (0, Nh.j)(bh, ie.N.filters, null), (0, Nh.j)(bh, ie.N.replay, null)
+                           (0, OK.k)(wK, Yz, "replays"), (0, OK.k)(wK, Pz.W.endedAt, (0, Pz.i)(KK)), (0, OK.k)(wK, Pz.W.filters, null), (0, OK.k)(wK, Pz.W.replay, null)
```

#### 2567. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29679` → after: `L29679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29679) · [Before (L29679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29679)

```diff
-                           children: [(0, Jh.jsx)(wh.$, {
+                           children: [(0, DK.jsx)(YK.ab, {
```

#### 2568. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29685` → after: `L29685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29685) · [Before (L29685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29685)

```diff
-                           }), fh && (0, Jh.jsx)(wh.$, {
+                           }), RK && (0, DK.jsx)(YK.ab, {
```

#### 2569. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29691` → after: `L29691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29691) · [Before (L29691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29691)

```diff
-                           }), (0, Jh.jsx)(wh.$, {
+                           }), (0, DK.jsx)(YK.ab, {
```

#### 2570. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29697` → after: `L29697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29697) · [Before (L29697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29697)

```diff
-                           }), (0, Jh.jsx)(wh.$, {
+                           }), (0, DK.jsx)(YK.ab, {
```

#### 2571. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29703` → after: `L29703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29703) · [Before (L29703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29703)

```diff
-                           }), Bh && (0, Jh.jsx)(wh.$, {
+                           }), iK && (0, DK.jsx)(YK.ab, {
```

#### 2572. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29713` → after: `L29713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29713) · [Before (L29713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29713)

```diff
-                             fallback: (0, Jh.jsx)(Ch.c, {}),
+                             fallback: (0, DK.jsx)(gK.e, {}),
```

#### 2573. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29723-L29725` → after: `L29723-L29725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29723-L29725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29723-L29725) · [Before (L29723-L29725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29723-L29725)

```diff
-                     var de = Bh(10183),
-                       Ie = (Bh(8482), Bh(10205), Bh(1787)),
-                       Je = Bh(2111);
+                     var Iz = iK(10469),
+                       Lz = (iK(8724), iK(10485), iK(1838)),
+                       Hz = iK(2175);
```

#### 2574. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29728` → after: `L29728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29728) · [Before (L29728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29728)

```diff
-                       return Promise.all([Bh.e(102), Bh.e(104), Bh.e(103), Bh.e(105), Bh.e(101), Bh.e(128), Bh.e(175)]).then((() => Bh(44304)))
+                       return Promise.all([iK.e(102), iK.e(104), iK.e(103), iK.e(105), iK.e(101), iK.e(128), iK.e(175)]).then((() => iK(44321)))
```

#### 2575. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29744` → after: `L29744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29744) · [Before (L29744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29744)

```diff
-                       } = (0, th.D)();
+                       } = (0, tK.C)();
```

#### 2576. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29759` → after: `L29759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29759) · [Before (L29759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29759)

```diff
-                             children: (0, Jh.jsx)(Ch.c, {})
+                             children: (0, DK.jsx)(gK.e, {})
```

#### 2577. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29767` → after: `L29767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29767) · [Before (L29767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29767)

```diff
-                     var se = Bh(10199);
+                     var Jz = iK(10478);
```

#### 2578. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29786` → after: `L29786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29786) · [Before (L29786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29786)

```diff
-                         } = (0, fh.e)(), [kh, Oh] = (0, xh.useState)("loading"), [vh, Zh] = (0, xh.useState)(null), Rh = aB(hh);
+                         } = (0, RK.c)(), [AK, XK] = (0, pK.useState)("loading"), [VK, rK] = (0, pK.useState)(null), QK = fi(KK);
```

#### 2579. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29790` → after: `L29790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29790) · [Before (L29790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29790)

```diff
-                           return Oh("loading"), Zh(null), (null === Rh ? Dh.e.getCustomGameBaseline(Bh, bh).then(TB) : Dh.e.getGameStats(Bh, Rh, bh).then(oB)).then((bh => {
+                           return XK("loading"), rK(null), (null === QK ? xK.c.getCustomGameBaseline(iK, wK).then(ti) : xK.c.getGameStats(iK, QK, wK).then(si)).then((wK => {
```

#### 2580. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29802` → after: `L29802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29802) · [Before (L29802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29802)

```diff
-                       return (0, Jh.jsxs)(Kb.c, {
+                       return (0, DK.jsxs)(uw.d, {
```

#### 2581. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29849` → after: `L29849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29849) · [Before (L29849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29849)

```diff
-                       } : uB(["bloxd", (0, Ve.e)(hh)], bh)
+                       } : ip(["bloxd", (0, By.j)(KK)], wK)
```

#### 2582. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29854-L29855` → after: `L29854-L29855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29854-L29855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29854-L29855) · [Before (L29854-L29855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29854-L29855)

```diff
-                         gameAnalyticsId: (0, vh.i)(hh, !0),
-                         name: (0, Ve.k)(hh, Bh),
+                         gameAnalyticsId: (0, VK.d)(KK, !0),
+                         name: (0, By.r)(KK, iK),
```

#### 2583. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29876` → after: `L29876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29876) · [Before (L29876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29876)

```diff
-                           Xh.c.getGame(bh, kh, !0).then((bh => {
+                           cK.e.getGame(wK, AK, !0).then((wK => {
```

#### 2584. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29900-L29901` → after: `L29900-L29901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29900-L29901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29900-L29901) · [Before (L29900-L29901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29900-L29901)

```diff
-                       } = (0, th.D)(), xh = (0, ah.useNavigatePreserveSearch)();
-                       return (0, Jh.jsxs)(wh.c, {
+                       } = (0, tK.C)(), pK = (0, MK.useNavigatePreserveSearch)();
+                       return (0, DK.jsxs)(YK.f, {
```

#### 2585. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29905` → after: `L29905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29905) · [Before (L29905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29905)

```diff
-                           }), (0, Kh.l)("studioLeaderboard"), xh(bh)
+                           }), (0, PK.p)("studioLeaderboard"), pK(wK)
```

#### 2586. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29929-L29930` → after: `L29929-L29930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29929-L29930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29929-L29930) · [Before (L29929-L29930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29929-L29930)

```diff
-                       } = (0, th.D)();
-                       return (0, Jh.jsxs)(Kb.c, {
+                       } = (0, tK.C)();
+                       return (0, DK.jsxs)(uw.d, {
```

#### 2587. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29946` → after: `L29946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29946) · [Before (L29946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29946)

```diff
-                               }), (0, Jh.jsx)(me.e, {
+                               }), (0, DK.jsx)(jz.c, {
```

#### 2588. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29964` → after: `L29964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29964) · [Before (L29964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29964)

```diff
-                                 children: (0, Zh.Eb)(Vh)
+                                 children: (0, rK.Hb)(aK)
```

#### 2589. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29972` → after: `L29972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L29972) · [Before (L29972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L29972)

```diff
-                                 children: (0, Rh.B)(vh)
+                                 children: (0, QK.I)(VK)
```

#### 2590. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30003` → after: `L30003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30003) · [Before (L30003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30003)

```diff
-                       } = (0, th.D)(), vh = Bh.overallPassed, Zh = (0, Te.c)(Bh);
+                       } = (0, tK.C)(), VK = iK.overallPassed, rK = (0, rz.e)(iK);
```

#### 2591. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30041` → after: `L30041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30041) · [Before (L30041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30041)

```diff
-                       }, `${kh}|${nh}`)
+                       }, `${AK}|${WK}`)
```

#### 2592. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30053` → after: `L30053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30053) · [Before (L30053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30053)

```diff
-                         children: [(0, Jh.jsx)(de.c, {
+                         children: [(0, DK.jsx)(Iz.d, {
```

#### 2593. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30056` → after: `L30056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30056) · [Before (L30056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30056)

```diff
-                           tabTo: null === kh ? void 0 : (0, se.c)(kh, !0)
+                           tabTo: null === AK ? void 0 : (0, Jz.e)(AK, !0)
```

#### 2594. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30059` → after: `L30059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30059) · [Before (L30059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30059)

```diff
-                           thumbnail: (0, Jh.jsx)(ih.c, {
+                           thumbnail: (0, DK.jsx)(IK.d, {
```

#### 2595. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30062` → after: `L30062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30062) · [Before (L30062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30062)

```diff
-                           playUrl: (0, Th.y)((0, nh.x)(bh.schematicId), bh),
+                           playUrl: (0, sK.D)((0, WK.B)(wK.schematicId), wK),
```

#### 2596. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30068-L30069` → after: `L30068-L30069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30068-L30069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30068-L30069) · [Before (L30068-L30069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30068-L30069)

```diff
-                           status: (0, Ve.d)(bh.gamePublished, null !== bh.takedown)
-                         }), (0, Jh.jsx)(Kb.c, {
+                           status: (0, By.g)(wK.gamePublished, null !== wK.takedown)
+                         }), (0, DK.jsx)(uw.d, {
```

#### 2597. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30095` → after: `L30095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30095) · [Before (L30095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30095)

```diff
-                       } = (0, th.D)(), Rh = (0, Lh.d)(bh, {
+                       } = (0, tK.C)(), QK = (0, hK.c)(wK, {
```

#### 2598. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30121` → after: `L30121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30121) · [Before (L30121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30121)

```diff
-                             return Xh.c.getGameApprovalInfo(bh, hh).then((hh => {
+                             return cK.e.getGameApprovalInfo(wK, KK).then((KK => {
```

#### 2599. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30142` → after: `L30142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30142) · [Before (L30142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30142)

```diff
-                             gameAnalyticsId: (0, vh.e)(hh.schematicId),
+                             gameAnalyticsId: (0, VK.c)(KK.schematicId),
```

#### 2600. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30152` → after: `L30152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30152) · [Before (L30152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30152)

```diff
-                           genre: "Other" === ph.gameCategory ? null : (0, Zh.Eb)(ph.gameCategory),
+                           genre: "Other" === NK.gameCategory ? null : (0, rK.Hb)(NK.gameCategory),
```

#### 2601. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30155-L30156` → after: `L30155-L30156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30155-L30156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30155-L30156) · [Before (L30155-L30156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30155-L30156)

```diff
-                         ah = (0, Th.y)((0, nh.x)(wh.schematicId), wh),
-                         Nh = Bh ? (0, Jh.jsx)(Qh.b, {
+                         MK = (0, sK.D)((0, WK.B)(YK.schematicId), YK),
+                         OK = iK ? (0, DK.jsx)(HK.c, {
```

#### 2602. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30165` → after: `L30165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30165) · [Before (L30165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30165)

```diff
-                           thumbnail: (0, Jh.jsx)(ih.c, {
+                           thumbnail: (0, DK.jsx)(IK.d, {
```

#### 2603. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30174` → after: `L30174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30174) · [Before (L30174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30174)

```diff
-                           status: Bh ? (0, Ve.d)(wh.gamePublished, null !== bh.takedown) : null,
+                           status: iK ? (0, By.g)(YK.gamePublished, null !== wK.takedown) : null,
```

#### 2604. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30190` → after: `L30190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30190) · [Before (L30190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30190)

```diff
-                           gameAnalyticsId: (0, vh.e)(bh.schematicId),
+                           gameAnalyticsId: (0, VK.c)(wK.schematicId),
```

#### 2605. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30220` → after: `L30220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30220) · [Before (L30220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30220)

```diff
-                                 }), (0, Jh.jsx)(Yh.f, {
+                                 }), (0, DK.jsx)(LK.e, {
```

#### 2606. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30223` → after: `L30223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30223) · [Before (L30223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30223)

```diff
-                               }), (0, Jh.jsx)(Yh.e, {
+                               }), (0, DK.jsx)(LK.c, {
```

#### 2607. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30235` → after: `L30235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30235) · [Before (L30235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30235)

```diff
-                       } = (0, th.D)(), {
+                       } = (0, tK.C)(), {
```

#### 2608. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30237` → after: `L30237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30237) · [Before (L30237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30237)

```diff
-                       } = (0, Vh.t)(), Bh = (0, ah.useNavigatePreserveSearch)(), {
+                       } = (0, aK.z)(), iK = (0, MK.useNavigatePreserveSearch)(), {
```

#### 2609. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30240-L30242` → after: `L30240-L30242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30240-L30242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30240-L30242) · [Before (L30240-L30242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30240-L30242)

```diff
-                       } = (0, fh.e)(), Zh = (0, de.j)();
-                       (0, gh.k)();
-                       const Rh = (0, gh.o)(),
+                       } = (0, RK.c)(), rK = (0, Iz.m)();
+                       (0, dK.l)();
+                       const QK = (0, dK.t)(),
```

#### 2610. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30247-L30248` → after: `L30247-L30248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30247-L30248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30247-L30248) · [Before (L30247-L30248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30247-L30248)

```diff
-                           const [hh, bh] = (0, Nh.l)();
-                           return [(Bh = hh.get(Ve.t), "manage" === Bh || "customEvents" === Bh ? Bh : qe), function(hh) {
+                           const [KK, wK] = (0, OK.o)();
+                           return [(iK = KK.get(By.E), "manage" === iK || "customEvents" === iK ? iK : Mz), function(KK) {
```

#### 2611. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30250` → after: `L30250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30250) · [Before (L30250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30250)

```diff
-                               (0, Nh.j)(bh, Ve.t, hh === qe ? null : hh)
+                               (0, OK.k)(wK, By.E, KK === Mz ? null : KK)
```

#### 2612. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30257` → after: `L30257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30257) · [Before (L30257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30257)

```diff
-                         Yh = "manage" === Th ? qe : Th;
+                         LK = "manage" === sK ? Mz : sK;
```

#### 2613. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30263` → after: `L30263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30263) · [Before (L30263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30263)

```diff
-                         const hh = (0, vh.k)(bh);
+                         const KK = (0, VK.e)(wK);
```

#### 2614. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30265-L30266` → after: `L30265-L30266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30265-L30266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30265-L30266) · [Before (L30265-L30266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30265-L30266)

```diff
-                           const hh = (0, Hh.i)(bh);
-                           if (!hh) return (0, Wh.ec)(bh) ? void Bh((0, Ve.l)((0, vh.e)(bh)), {
+                           const KK = (0, jK.f)(wK);
+                           if (!KK) return (0, vK.kc)(wK) ? void iK((0, By.u)((0, VK.c)(wK)), {
```

#### 2615. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30283-L30284` → after: `L30283-L30284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30283-L30284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30283-L30284) · [Before (L30283-L30284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30283-L30284)

```diff
-                           const Vh = (0, vh.i)(hh, !0);
-                           return Xh.c.getGamesByAnalyticsIds(kh, [Vh]).then((hh => {
+                           const aK = (0, VK.d)(KK, !0);
+                           return cK.e.getGamesByAnalyticsIds(AK, [aK]).then((KK => {
```

#### 2616. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30287` → after: `L30287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30287) · [Before (L30287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30287)

```diff
-                               return "loaded" !== bh.status || "firstPartyGame" !== bh.game.type ? bh : {
+                               return "loaded" !== wK.status || "firstPartyGame" !== wK.game.type ? wK : {
```

#### 2617. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30291` → after: `L30291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30291) · [Before (L30291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30291)

```diff
-                                   rankFields: null !== (Bh = hh[Vh]) && void 0 !== Bh ? Bh : {}
+                                   rankFields: null !== (iK = KK[aK]) && void 0 !== iK ? iK : {}
```

#### 2618. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30305` → after: `L30305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30305) · [Before (L30305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30305)

```diff
-                         }), Xh.c.getGame(kh, hh, !0).then((hh => {
+                         }), cK.e.getGame(AK, KK, !0).then((KK => {
```

#### 2619. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30320` → after: `L30320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30320) · [Before (L30320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30320)

```diff
-                             isTakenDown: null !== (0, Xh.j)(hh)
+                             isTakenDown: null !== (0, cK.g)(KK)
```

#### 2620. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30331-L30332` → after: `L30331-L30332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30331-L30332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30331-L30332) · [Before (L30331-L30332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30331-L30332)

```diff
-                           children: (0, Jh.jsx)(Ch.c, {})
-                         }), "error" === nh.status && Zh && (0, Jh.jsx)(de.c, {
+                           children: (0, DK.jsx)(gK.e, {})
+                         }), "error" === WK.status && rK && (0, DK.jsx)(Iz.d, {
```

#### 2621. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30334` → after: `L30334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30334) · [Before (L30334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30334)

```diff
-                           exitTo: Ve.p.monetise
+                           exitTo: By.B.monetise
```

#### 2622. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30359` → after: `L30359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30359) · [Before (L30359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30359)

```diff
-                             title: (0, Ve.k)(Qh.game, hh),
+                             title: (0, By.r)(HK.game, KK),
```

#### 2623. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30362` → after: `L30362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30362) · [Before (L30362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30362)

```diff
-                               src: (0, Ve.h)(Qh.game),
+                               src: (0, By.n)(HK.game),
```

#### 2624. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30365-L30366` → after: `L30365-L30366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30365-L30366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30365-L30366) · [Before (L30365-L30366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30365-L30366)

```diff
-                             playUrl: (0, Ve.g)(Qh.game),
-                             category: (0, Ve.e)(Qh.game),
+                             playUrl: (0, By.l)(HK.game),
+                             category: (0, By.j)(HK.game),
```

#### 2625. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30374` → after: `L30374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30374) · [Before (L30374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30374)

```diff
-                             children: [(0, Jh.jsx)(wh.$, {
+                             children: [(0, DK.jsx)(YK.ab, {
```

#### 2626. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30380` → after: `L30380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30380) · [Before (L30380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30380)

```diff
-                             }), (0, Jh.jsx)(wh.$, {
+                             }), (0, DK.jsx)(YK.ab, {
```

#### 2627. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30396` → after: `L30396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30396) · [Before (L30396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30396)

```diff
-                             }, `${Qh.game}|${null===Qh.rankFields}`),
+                             }, `${HK.game}|${null===HK.rankFields}`),
```

#### 2628. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30402` → after: `L30402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30402) · [Before (L30402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30402)

```diff
-                   }, 8498: (hh, bh, Bh) => {
+                   }, 8741: (KK, wK, iK) => {
```

#### 2629. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30404-L30405` → after: `L30404-L30405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30404-L30405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30404-L30405) · [Before (L30404-L30405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30404-L30405)

```diff
-                       e: () => nh,
-                       g: () => Rh
+                       c: () => WK,
+                       e: () => QK
```

#### 2630. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30407-L30411` → after: `L30407-L30411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30407-L30411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30407-L30411) · [Before (L30407-L30411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30407-L30411)

```diff
-                     var xh = Bh(734),
-                       Vh = Bh(1467),
-                       kh = Bh(1815),
-                       Oh = Bh(2007),
-                       vh = Bh(1364);
+                     var pK = iK(710),
+                       aK = iK(1496),
+                       AK = iK(1862),
+                       XK = iK(2060),
+                       VK = iK(1368);
```

#### 2631. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30419-L30420` → after: `L30419-L30420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30419-L30420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30419-L30420) · [Before (L30419-L30420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30419-L30420)

```diff
-                       } = (0, Vh.D)(), Oh = Bh("studio:liveCcu", {
-                         players: (0, xh.B)(bh)
+                       } = (0, aK.C)(), XK = iK("studio:liveCcu", {
+                         players: (0, pK.I)(wK)
```

#### 2632. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30422` → after: `L30422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30422) · [Before (L30422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30422)

```diff
-                       return (0, vh.jsx)(kh.f, {
+                       return (0, VK.jsx)(AK.d, {
```

#### 2633. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30429` → after: `L30429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30429) · [Before (L30429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30429)

```diff
-                           children: (0, xh.B)(bh)
+                           children: (0, pK.I)(wK)
```

#### 2634. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30460` → after: `L30460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30460) · [Before (L30460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30460)

```diff
-                         src: (0, Oh.h)(bh),
+                         src: (0, XK.n)(wK),
```

#### 2635. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30464` → after: `L30464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30464) · [Before (L30464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30464)

```diff
-                   }, 10170: (hh, bh, Bh) => {
+                   }, 10449: (KK, wK, iK) => {
```

#### 2636. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30470-L30472` → after: `L30468-L30470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30468-L30470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30468-L30470) · [Before (L30470-L30472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30470-L30472)

```diff
-                       I: () => Hh,
-                       M: () => Wh,
-                       N: () => Kh,
+                       G: () => bK,
+                       H: () => MK,
+                       L: () => sK,
```

#### 2637. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30474-L30475` → after: `L30472-L30478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30472-L30478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30472-L30478) · [Before (L30474-L30475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30474-L30475)

```diff
-                       d: () => fh,
-                       h: () => Ch,
+                       R: () => jK,
+                       V: () => vK,
+                       W: () => PK,
+                       Z: () => cK,
+                       e: () => RK,
+                       i: () => gK,
+                       j: () => tK,
```

#### 2638. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30478-L30482` → after: `L30481-L30482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30481-L30482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30481-L30482) · [Before (L30478-L30482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30478-L30482)

```diff
-                       q: () => ph,
-                       s: () => Qh,
-                       w: () => Nh,
-                       x: () => gh,
-                       z: () => Ih
+                       t: () => HK,
+                       w: () => OK
```

#### 2639. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30484-L30487` → after: `L30484-L30487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30484-L30487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30484-L30487) · [Before (L30484-L30487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30484-L30487)

```diff
-                     var xh = Bh(10172),
-                       Vh = Bh(6183),
-                       kh = Bh(395),
-                       Oh = Bh(10174);
+                     var pK = iK(10454),
+                       aK = iK(6341),
+                       AK = iK(414),
+                       XK = iK(10457);
```

#### 2640. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30504-L30505` → after: `L30504-L30505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30504-L30505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30504-L30505) · [Before (L30504-L30505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30504-L30505)

```diff
-                     const Rh = (0, xh.q)("game_playable"),
-                       nh = (0, xh.q)("first_move"),
+                     const QK = (0, pK.r)("game_playable"),
+                       WK = (0, pK.r)("first_move"),
```

#### 2641. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30508` → after: `L30508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30508) · [Before (L30508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30508)

```diff
-                         quickQuits: hh => hh.inGameDurationMs < Vh.n,
+                         quickQuits: KK => KK.inGameDurationMs < aK.p,
```

#### 2642. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30512` → after: `L30512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30512) · [Before (L30512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30512)

```diff
-                             return (0, xh.q)("string" === typeof bh ? bh : void 0)
+                             return (0, pK.r)("string" === typeof wK ? wK : void 0)
```

#### 2643. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30531` → after: `L30531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30531) · [Before (L30531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30531)

```diff
-                       const Bh = new Set(null !== (bh = null === hh || void 0 === hh ? void 0 : hh.split(",")) && void 0 !== bh ? bh : []);
+                       const iK = new Set(null !== (wK = null === KK || void 0 === KK ? void 0 : KK.split(",")) && void 0 !== wK ? wK : []);
```

#### 2644. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30550` → after: `L30550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30550) · [Before (L30550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30550)

```diff
-                       return null === Bh || bh.some((hh => hh.recordingId === Bh)) ? bh : hh.filter((hh => hh.recordingId === Bh || bh.includes(hh)))
+                       return null === iK || wK.some((KK => KK.recordingId === iK)) ? wK : KK.filter((KK => KK.recordingId === iK || wK.includes(KK)))
```

#### 2645. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30569` → after: `L30569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30569) · [Before (L30569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30569)

```diff
-                       return null === hh ? null : `${hh.minute}${hh.orLonger?"+":""}`
+                       return null === KK ? null : `${KK.minute}${KK.orLonger?"+":""}`
```

#### 2646. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30600` → after: `L30600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30600) · [Before (L30600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30600)

```diff
-                       return hh instanceof kh.d && null !== hh.errorMessageForUser ? hh.errorMessageForUser : bh
+                       return KK instanceof AK.b && null !== KK.errorMessageForUser ? KK.errorMessageForUser : wK
```

#### 2647. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30604-L30605` → after: `L30604-L30605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30604-L30605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30604-L30605) · [Before (L30604-L30605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30604-L30605)

```diff
-                       if (!bh.ok) throw new Error(`HTTP ${bh.status}`);
-                       return (0, Oh.h)(await bh.arrayBuffer())
+                       if (!wK.ok) throw new Error(`HTTP ${wK.status}`);
+                       return (0, XK.g)(await wK.arrayBuffer())
```

#### 2648. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30609` → after: `L30609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30609) · [Before (L30609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30609)

```diff
-                       if (!bh.ok) throw new Error(`HTTP ${bh.status}`);
+                       if (!wK.ok) throw new Error(`HTTP ${wK.status}`);
```

#### 2649. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30623` → after: `L30623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30623) · [Before (L30623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30623)

```diff
-                       const Bh = null !== (bh = hh.now) && void 0 !== bh ? bh : Date.now;
+                       const iK = null !== (wK = KK.now) && void 0 !== wK ? wK : Date.now;
```

#### 2650. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30692` → after: `L30692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30692) · [Before (L30692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30692)

```diff
-                   }, 10029: (hh, bh, Bh) => {
+                   }, 10269: (KK, wK, iK) => {
```

#### 2651. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30694` → after: `L30694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30694) · [Before (L30694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30694)

```diff
-                       e: () => xh
+                       d: () => pK
```

#### 2652. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30697-L30699` → after: `L30697-L30699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30697-L30699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30697-L30699) · [Before (L30697-L30699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30697-L30699)

```diff
-                       1: Bh(10038),
-                       2: Bh(10042),
-                       3: Bh(10045)
+                       1: iK(10278),
+                       2: iK(10282),
+                       3: iK(10286)
```

#### 2653. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30701` → after: `L30701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30701) · [Before (L30701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30701)

```diff
-                   }, 10088: (hh, bh, Bh) => {
+                   }, 10342: (KK, wK, iK) => {
```

#### 2654. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30703-L30704` → after: `L30703-L30704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30703-L30704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30703-L30704) · [Before (L30703-L30704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30703-L30704)

```diff
-                       b: () => Kh,
-                       c: () => wh
+                       e: () => PK,
+                       h: () => YK
```

#### 2655. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30706` → after: `L30706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30706) · [Before (L30706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30706)

```diff
-                     var xh = Bh(52);
+                     var pK = iK(59);
```

#### 2656. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30715` → after: `L30715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30715) · [Before (L30715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30715)

```diff
-                         this.mk = 0, this.wk = 0, this.yVelocity = 0
+                         this.WA = 0, this.UA = 0, this.yVelocity = 0
```

#### 2657. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30718` → after: `L30718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30718) · [Before (L30718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30718)

```diff
-                         this.mk = 0, this.wk = 0, this.yVelocity = 0
+                         this.WA = 0, this.UA = 0, this.yVelocity = 0
```

#### 2658. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30721-L30723` → after: `L30721-L30723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30721-L30723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30721-L30723) · [Before (L30721-L30723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30721-L30723)

```diff
-                     var oh = Bh(889),
-                       Wh = Bh(10093),
-                       Th = Bh(2610);
+                     var UK = iK(866),
+                       vK = iK(10349),
+                       sK = iK(2722);
```

#### 2659. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30736` → after: `L30736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30736) · [Before (L30736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30736)

```diff
-                       return th.has(hh) || bh.has(hh) ? null : null !== (Bh = Hh.find((bh => Kh(bh, hh)))) && void 0 !== Bh ? Bh : null
+                       return tK.has(KK) || wK.has(KK) ? null : null !== (iK = jK.find((wK => PK(wK, KK)))) && void 0 !== iK ? iK : null
```

#### 2660. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30743` → after: `L30743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30743) · [Before (L30743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30743)

```diff
-                         zN: Th,
+                         gJ: sK,
```

#### 2661. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30778-L30779` → after: `L30778-L30779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30778-L30779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30778-L30779) · [Before (L30778-L30779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30778-L30779)

```diff
-                           hh.mk = bh ? Math.min(hh.mk + kh / Vh * nh, kh) : 0, 0 === Bh ? hh.wk = 0 : xh ? hh.wk = nh : hh.wk += nh;
-                           const oh = Math.min(hh.wk, Vh) / Vh,
+                           KK.WA = wK ? Math.min(KK.WA + AK / aK * WK, AK) : 0, 0 === iK ? KK.UA = 0 : pK ? KK.UA = WK : KK.UA += WK;
+                           const UK = Math.min(KK.UA, aK) / aK,
```

#### 2662. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30782` → after: `L30782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30782) · [Before (L30782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30782)

```diff
-                         }(nh, Kh, mh, Ch, Bh * oh.l.clientTicksPerSecond);
+                         }(WK, PK, uK, gK, iK * UK.k.clientTicksPerSecond);
```

#### 2663. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30784` → after: `L30784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30784) · [Before (L30784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30784)

```diff
-                         const Yh = (bh.isRunning ? Wh.e.runningSpeed : Wh.e.walkingSpeed) * (1 + nh.mk),
+                         const LK = (wK.isRunning ? vK.d.runningSpeed : vK.d.walkingSpeed) * (1 + WK.WA),
```

#### 2664. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30816` → after: `L30816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30816) · [Before (L30816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30816)

```diff
-                   }, 8612: (hh, bh, Bh) => {
+                   }, 8871: (KK, wK, iK) => {
```

#### 2665. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30818-L30820` → after: `L30818-L30820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30818-L30820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30818-L30820) · [Before (L30818-L30820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30818-L30820)

```diff
-                       e: () => xh.g,
-                       i: () => Vh,
-                       k: () => xh.n
+                       d: () => pK.e,
+                       e: () => aK,
+                       h: () => pK.m
```

#### 2666. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30822` → after: `L30822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30822) · [Before (L30822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30822)

```diff
-                     var xh = Bh(8616);
+                     var pK = iK(8877);
```

#### 2667. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30827` → after: `L30827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30827) · [Before (L30827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30827)

```diff
-                   }, 8645: (hh, bh, Bh) => {
+                   }, 8907: (KK, wK, iK) => {
```

#### 2668. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30829` → after: `L30829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30829) · [Before (L30829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30829)

```diff
-                       e: () => Rh
+                       c: () => QK
```

#### 2669. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30831-L30833` → after: `L30831-L30833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30831-L30833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30831-L30833) · [Before (L30831-L30833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30831-L30833)

```diff
-                     var xh = Bh(8650),
-                       Vh = Bh(1473),
-                       kh = Bh(1391);
+                     var pK = iK(8910),
+                       aK = iK(1505),
+                       AK = iK(1403);
```

#### 2670. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L30847` → after: `L30847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R30847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L30847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L30847) · [Before (L30847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L30847)

```diff
-                         return await (0, kh.postJsonWithMetricsCookiesAndJsonResponse)(`${Vh.clientSideServerUrls.indexUrl}${hh}`, Bh, xh, bh.getMetricsCookies())
+                         return await (0, AK.postJsonWithMetricsCookiesAndJsonResponse)(`${aK.clientSideServerUrls.indexUrl}${KK}`, iK, pK, wK.getMetricsCookies())
```

#### 2671. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31021` → after: `L31021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31021) · [Before (L31021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31021)

```diff
-                           vh = await this.makeStudioApiRequest(xh.e, hh, Oh);
+                           VK = await this.makeStudioApiRequest(pK.d, KK, XK);
```

#### 2672. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31026` → after: `L31026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31026) · [Before (L31026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31026)

```diff
-                   }, 10143: (hh, bh, Bh) => {
+                   }, 10407: (KK, wK, iK) => {
```

#### 2673. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31028` → after: `L31028-L31029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31028-L31029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31028-L31029) · [Before (L31028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31028)

```diff
-                       e: () => Hh,
+                       d: () => jK,
+                       g: () => YK,
```

#### 2674. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31030-L31032` → after: `L31031-L31032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31031-L31032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31031-L31032) · [Before (L31030-L31032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31030-L31032)

```diff
-                       l: () => Xh,
-                       m: () => Kh,
-                       n: () => fh
+                       j: () => PK,
+                       k: () => RK
```

#### 2675. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31034-L31043` → after: `L31034-L31043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31034-L31043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31034-L31043) · [Before (L31034-L31043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31034-L31043)

```diff
-                     var xh = Bh(10152),
-                       Vh = Bh(1736),
-                       kh = Bh(34),
-                       Oh = Bh(810),
-                       vh = Bh(1493),
-                       Zh = Bh(2329),
-                       Rh = Bh(10149),
-                       nh = Bh(2458),
-                       oh = Bh(1729),
-                       Wh = Bh(1710);
+                     var pK = iK(10422),
+                       aK = iK(1774),
+                       AK = iK(36),
+                       XK = iK(775),
+                       VK = iK(1517),
+                       rK = iK(2434),
+                       QK = iK(10413),
+                       WK = iK(2544),
+                       UK = iK(1756),
+                       vK = iK(1736);
```

#### 2676. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31049` → after: `L31049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31049) · [Before (L31049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31049)

```diff
-                       return hh.replace(/\/\/[^/:?]+/, `//${bh}`)
+                       return KK.replace(/\/\/[^/:?]+/, `//${wK}`)
```

#### 2677. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31057` → after: `L31057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31057) · [Before (L31057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31057)

```diff
-                         xh = await (0, vh.q)(hh, {
+                         pK = await (0, VK.p)(KK, {
```

#### 2678. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31066` → after: `L31066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31066) · [Before (L31066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31066)

```diff
-                       return null !== xh && void 0 !== xh ? xh : {
+                       return null !== pK && void 0 !== pK ? pK : {
```

#### 2679. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31084` → after: `L31084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31084) · [Before (L31084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31084)

```diff
-                         return (0, xh.o)(hh) && this.holdsAlias() ? (0, xh.f)(hh) : hh
+                         return (0, pK.m)(KK) && this.holdsAlias() ? (0, pK.f)(KK) : KK
```

#### 2680. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31090` → after: `L31090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31090) · [Before (L31090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31090)

```diff
-                         return (0, xh.k)(Vh) ? await this.afterAliasJoinFailed(Vh, bh, Bh) : void 0 !== bh.gameServerUnreachable && this.checksJoinsTo(Vh) && this.settle(await this.check(Vh)) ? "reroute" : null
+                         return (0, pK.j)(aK) ? await this.afterAliasJoinFailed(aK, wK, iK) : void 0 !== wK.gameServerUnreachable && this.checksJoinsTo(aK) && this.settle(await this.check(aK)) ? "reroute" : null
```

#### 2681. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31096` → after: `L31096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31096) · [Before (L31096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31096)

```diff
-                         this.deps.enabled && void 0 !== Bh && "refused" !== Bh.at && (0, xh.o)(Xh(hh)) && this.deps.report("game_server_route", `direct_join_failed:${Bh.at}`, Bh.code)
+                         this.deps.enabled && void 0 !== iK && "refused" !== iK.at && (0, pK.m)(cK(KK)) && this.deps.report("game_server_route", `direct_join_failed:${iK.at}`, iK.code)
```

#### 2682. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31101` → after: `L31101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31101) · [Before (L31101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31101)

```diff
-                         if ((0, xh.k)(Bh) && "cloudflare" === (null === Vh || void 0 === Vh ? void 0 : Vh.route) && Vh.until - this.deps.now() <= Th && this.deps.storage.removeItem(th), !this.deps.enabled || !(0, xh.o)(Bh)) return null;
+                         if ((0, pK.j)(iK) && "cloudflare" === (null === aK || void 0 === aK ? void 0 : aK.route) && aK.until - this.deps.now() <= sK && this.deps.storage.removeItem(tK), !this.deps.enabled || !(0, pK.m)(iK)) return null;
```

#### 2683. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31141` → after: `L31141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31141) · [Before (L31141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31141)

```diff
-                         void 0 === bh ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === bh.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", bh.code) : this.deps.report("game_server_route", `cf_retry_failed:${bh.at}`, bh.code)
+                         void 0 === wK ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === wK.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", wK.code) : this.deps.report("game_server_route", `cf_retry_failed:${wK.at}`, wK.code)
```

#### 2684. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31145` → after: `L31145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31145) · [Before (L31145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31145)

```diff
-                         const bh = (0, xh.k)(Xh(hh));
+                         const wK = (0, pK.j)(cK(KK));
```

#### 2685. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31162-L31163` → after: `L31162-L31163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31162-L31163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31162-L31163) · [Before (L31162-L31163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31162-L31163)

```diff
-                           Bh = (0, xh.k)(bh);
-                         if (!Bh && !(0, xh.o)(bh)) return;
+                           iK = (0, pK.j)(wK);
+                         if (!iK && !(0, pK.m)(wK)) return;
```

#### 2686. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31169` → after: `L31169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31169) · [Before (L31169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31169)

```diff
-                         const Oh = Bh ? (0, xh.i)(bh) : bh;
+                         const XK = iK ? (0, pK.g)(wK) : wK;
```

#### 2687. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31180` → after: `L31180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31180) · [Before (L31180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31180)

```diff
-                         return void 0 === kh ? null : "refused" === kh.at ? (this.deps.report("game_server_route", "cf_join_refused", kh.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${kh.at}`, kh.code), null !== Bh && this.deps.report("game_server_route", … [truncated]
+                         return void 0 === AK ? null : "refused" === AK.at ? (this.deps.report("game_server_route", "cf_join_refused", AK.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${AK.at}`, AK.code), null !== iK && this.deps.report("game_server_route", … [truncated]
```

#### 2688. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31186` → after: `L31186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31186) · [Before (L31186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31186)

```diff
-                         return (0, xh.o)(hh) && "direct" !== this.heldRoute()
+                         return (0, pK.m)(KK) && "direct" !== this.heldRoute()
```

#### 2689. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31225` → after: `L31225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31225) · [Before (L31225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31225)

```diff
-                         return this.deps.probe(`https://${hh}/version`, bh)
+                         return this.deps.probe(`https://${KK}/version`, wK)
```

#### 2690. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31248-L31249` → after: `L31248-L31249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31248-L31249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31248-L31249) · [Before (L31248-L31249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31248-L31249)

```diff
-                       storage: kh.e,
-                       silenceSwitchOff: () => (0, Wh.c)(Vh.k, {
+                       storage: AK.f,
+                       silenceSwitchOff: () => (0, vK.c)(aK.i, {
```

#### 2691. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31254` → after: `L31254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31254) · [Before (L31254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31254)

```diff
-                       report: nh.U,
+                       report: WK.O,
```

#### 2692. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31263` → after: `L31263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31263) · [Before (L31263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31263)

```diff
-                       seatLegs: Rh.g
+                       seatLegs: QK.d
```

#### 2693. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31265` → after: `L31265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31265) · [Before (L31265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31265)

```diff
-                   }, 10149: (hh, bh, Bh) => {
+                   }, 10413: (KK, wK, iK) => {
```

#### 2694. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31268-L31269` → after: `L31269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31269) · [Before (L31268-L31269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31268-L31269)

```diff
-                       d: () => Vh,
-                       g: () => kh
+                       d: () => AK
```

#### 2695. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31271` → after: `L31271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31271) · [Before (L31271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31271)

```diff
-                     var xh = Bh(1093);
+                     var pK = iK(1116);
```

#### 2696. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31307` → after: `L31307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31307) · [Before (L31307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31307)

```diff
-                         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new xh.d(45e3, hh), this.slow = new xh.d(8e3, (() => {
+                         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new pK.c(45e3, KK), this.slow = new pK.c(8e3, (() => {
```

#### 2697. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31327` → after: `L31327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31327) · [Before (L31327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31327)

```diff
-                   }, 10059: (hh, bh, Bh) => {
+                   }, 10307: (KK, wK, iK) => {
```

#### 2698. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31329` → after: `L31329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31329) · [Before (L31329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31329)

```diff
-                       e: () => Vh
+                       c: () => aK
```

#### 2699. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31343` → after: `L31343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31343) · [Before (L31343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31343)

```diff
-                   }, 8634: (hh, bh, Bh) => {
+                   }, 8895: (KK, wK, iK) => {
```

#### 2700. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31355-L31358` → after: `L31355-L31358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31355-L31358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31355-L31358) · [Before (L31355-L31358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31355-L31358)

```diff
-                         textureOverrides: null !== (bh = hh.textureOverrides) && void 0 !== bh ? bh : {},
-                         modelOverrides: null !== (Bh = hh.modelOverrides) && void 0 !== Bh ? Bh : {},
-                         skyBoxes: null !== (xh = hh.skyBoxes) && void 0 !== xh ? xh : {},
-                         customCss: null !== (Vh = hh.customCss) && void 0 !== Vh ? Vh : {
+                         textureOverrides: null !== (wK = KK.textureOverrides) && void 0 !== wK ? wK : {},
+                         modelOverrides: null !== (iK = KK.modelOverrides) && void 0 !== iK ? iK : {},
+                         skyBoxes: null !== (pK = KK.skyBoxes) && void 0 !== pK ? pK : {},
+                         customCss: null !== (aK = KK.customCss) && void 0 !== aK ? aK : {
```

#### 2701. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31362` → after: `L31362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31362) · [Before (L31362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31362)

```diff
-                         animations: null !== (kh = hh.animations) && void 0 !== kh ? kh : {}
+                         animations: null !== (AK = KK.animations) && void 0 !== AK ? AK : {}
```

#### 2702. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31375-L31376` → after: `L31375-L31376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31375-L31376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31375-L31376) · [Before (L31375-L31376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31375-L31376)

```diff
-                       c: () => Vh,
-                       g: () => xh
+                       b: () => aK,
+                       d: () => pK
```

#### 2703. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31378` → after: `L31378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31378) · [Before (L31378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31378)

```diff
-                   }, 8630: (hh, bh, Bh) => {
+                   }, 8888: (KK, wK, iK) => {
```

#### 2704. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31380-L31381` → after: `L31380-L31381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31380-L31381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31380-L31381) · [Before (L31380-L31381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31380-L31381)

```diff
-                       d: () => Oh,
-                       h: () => vh
+                       b: () => XK,
+                       c: () => VK
```

#### 2705. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31383-L31384` → after: `L31383-L31384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31383-L31384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31383-L31384) · [Before (L31383-L31384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31383-L31384)

```diff
-                     var xh = Bh(3065),
-                       Vh = Bh(8634);
+                     var pK = iK(3196),
+                       aK = iK(8895);
```

#### 2706. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31389` → after: `L31389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31389) · [Before (L31389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31389)

```diff
-                         pack: hh.metaData.id === xh.e ? null : hh
+                         pack: KK.metaData.id === pK.d ? null : KK
```

#### 2707. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31394` → after: `L31394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31394) · [Before (L31394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31394)

```diff
-                       return !(null === kh || !(0, Vh.g)(kh.pack, hh)) && (kh = null, !0)
+                       return !(null === AK || !(0, aK.d)(AK.pack, KK)) && (AK = null, !0)
```

#### 2708. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31396` → after: `L31396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31396) · [Before (L31396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31396)

```diff
-                   }, 10209: (hh, bh, Bh) => {
+                   }, 10494: (KK, wK, iK) => {
```

#### 2709. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31417` → after: `L31417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31417) · [Before (L31417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31417)

```diff
-                   }, 8343: (hh, bh, Bh) => {
+                   }, 8605: (KK, wK, iK) => {
```

#### 2710. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31420-L31421` → after: `L31420-L31423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31420-L31423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31420-L31423) · [Before (L31420-L31421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31420-L31421)

```diff
-                       e: () => oh,
-                       g: () => xh,
+                       b: () => UK,
+                       c: () => pK,
+                       d: () => XK,
+                       h: () => cK,
```

#### 2711. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31423-L31425` → after: `L31425-L31426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31425-L31426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31425-L31426) · [Before (L31423-L31425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31423-L31425)

```diff
-                       l: () => Xh,
-                       m: () => fh,
-                       q: () => vh,
+                       n: () => VK,
+                       r: () => aK,
```

#### 2712. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31444` → after: `L31444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31444) · [Before (L31444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31444)

```diff
-                     const Oh = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${xh.source}`, "g");
+                     const XK = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${pK.source}`, "g");
```

#### 2713. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31456` → after: `L31456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31456) · [Before (L31456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31456)

```diff
-                       for (const Bh of hh.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) bh.length > 0 && bh[bh.length - 1].endsWith("\\") ? bh[bh.length - 1] += `|${Bh}` : bh.push(Bh);
+                       for (const iK of KK.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) wK.length > 0 && wK[wK.length - 1].endsWith("\\") ? wK[wK.length - 1] += `|${iK}` : wK.push(iK);
```

#### 2714. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31472` → after: `L31472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31472) · [Before (L31472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31472)

```diff
-                           xh && (xh.text += ` ${Vh.trim()}`);
+                           pK && (pK.text += ` ${aK.trim()}`);
```

#### 2715. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31586-L31587` → after: `L31586-L31587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31586-L31587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31586-L31587) · [Before (L31586-L31587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31586-L31587)

```diff
-                           const hh = (null !== (vh = Oh.get(Rh.anchor)) && void 0 !== vh ? vh : 0) + 1;
-                           Oh.set(Rh.anchor, hh), hh > 1 && (Rh.anchor = `${Rh.anchor}-${hh}`)
+                           const KK = (null !== (VK = XK.get(QK.anchor)) && void 0 !== VK ? VK : 0) + 1;
+                           XK.set(QK.anchor, KK), KK > 1 && (QK.anchor = `${QK.anchor}-${KK}`)
```

#### 2716. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31643` → after: `L31643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31643) · [Before (L31643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31643)

```diff
-                           const bh = hh => hh.map((hh => `${hh.text} ${bh(hh.children)}`)).join(" ");
+                           const wK = KK => KK.map((KK => `${KK.text} ${wK(KK.children)}`)).join(" ");
```

#### 2717. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31654` → after: `L31654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31654) · [Before (L31654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31654)

```diff
-                   }, 10152: (hh, bh, Bh) => {
+                   }, 10422: (KK, wK, iK) => {
```

#### 2718. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31658-L31660` → after: `L31658-L31660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31658-L31660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31658-L31660) · [Before (L31658-L31660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31658-L31660)

```diff
-                       i: () => kh,
-                       k: () => Oh,
-                       o: () => vh
+                       g: () => AK,
+                       j: () => XK,
+                       m: () => VK
```

#### 2719. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31665` → after: `L31665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31665) · [Before (L31665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31665)

```diff
-                       return `${xh}${hh}`
+                       return `${pK}${KK}`
```

#### 2720. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31680` → after: `L31680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31680) · [Before (L31680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31680)

```diff
-                   }, 10172: (hh, bh, Bh) => {
+                   }, 10454: (KK, wK, iK) => {
```

#### 2721. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31682` → after: `L31682-L31683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31682-L31683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31682-L31683) · [Before (L31682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31682)

```diff
-                       e: () => xh,
+                       b: () => pK,
+                       f: () => AK,
```

#### 2722. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31684-L31685` → after: `L31685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31685) · [Before (L31684-L31685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31684-L31685)

```diff
-                       i: () => Vh,
-                       k: () => Oh,
+                       j: () => XK,
```

#### 2723. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31687` → after: `L31687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31687) · [Before (L31687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31687)

```diff
-                       q: () => vh
+                       r: () => VK
```

#### 2724. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31699` → after: `L31699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31699) · [Before (L31699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31699)

```diff
-                       return vh(bh) > vh(hh) ? bh : hh
+                       return VK(wK) > VK(KK) ? wK : KK
```

#### 2725. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31701` → after: `L31701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31701) · [Before (L31701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31701)

```diff
-                   }, 10179: (hh, bh, Bh) => {
+                   }, 10465: (KK, wK, iK) => {
```

#### 2726. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31703-L31706` → after: `L31703-L31706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31703-L31706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31703-L31706) · [Before (L31703-L31706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31703-L31706)

```diff
-                       b: () => xh,
-                       f: () => kh,
-                       j: () => vh,
-                       n: () => Rh
+                       e: () => pK,
+                       g: () => AK,
+                       h: () => VK,
+                       l: () => QK
```

#### 2727. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31708` → after: `L31708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31708) · [Before (L31708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31708)

```diff
-                     const xh = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((hh => `Key${hh}`)), ...Array.from({
+                     const pK = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((KK => `Key${KK}`)), ...Array.from({
```

#### 2728. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31710` → after: `L31710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31710) · [Before (L31710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31710)

```diff
-                       }, ((hh, bh) => `Digit${bh}`)), ...Array.from({
+                       }, ((KK, wK) => `Digit${wK}`)), ...Array.from({
```

#### 2729. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31712` → after: `L31712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31712) · [Before (L31712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31712)

```diff
-                       }, ((hh, bh) => `F${bh+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "Arro … [truncated]
+                       }, ((KK, wK) => `F${wK+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "Arro … [truncated]
```

#### 2730. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31714` → after: `L31714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31714) · [Before (L31714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31714)

```diff
-                       }, ((hh, bh) => `Numpad${bh}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+                       }, ((KK, wK) => `Numpad${wK}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
```

#### 2731. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31719` → after: `L31719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31719) · [Before (L31719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31719)

```diff
-                       return null !== (bh = Vh.get(hh)) && void 0 !== bh ? bh : 0
+                       return null !== (wK = aK.get(KK)) && void 0 !== wK ? wK : 0
```

#### 2732. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31731` → after: `L31731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31731) · [Before (L31731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31731)

```diff
-                   }, 8650: (hh, bh, Bh) => {
+                   }, 8910: (KK, wK, iK) => {
```

#### 2733. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31733-L31735` → after: `L31733-L31735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31733-L31735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31733-L31735) · [Before (L31733-L31735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31733-L31735)

```diff
-                       b: () => Vh,
-                       e: () => xh,
-                       f: () => kh
+                       c: () => aK,
+                       d: () => pK,
+                       g: () => AK
```

#### 2734. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31740` → after: `L31740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31740) · [Before (L31740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31740)

```diff
-                   }, 10174: (hh, bh, Bh) => {
+                   }, 10457: (KK, wK, iK) => {
```

#### 2735. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31742-L31743` → after: `L31742-L31743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31742-L31743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31742-L31743) · [Before (L31742-L31743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31742-L31743)

```diff
-                       d: () => Lh,
-                       h: () => ph
+                       c: () => hK,
+                       g: () => NK
```

#### 2736. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31745` → after: `L31745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31745) · [Before (L31745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31745)

```diff
-                     var xh = Bh(10179);
+                     var pK = iK(10465);
```

#### 2737. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31791` → after: `L31791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31791) · [Before (L31791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31791)

```diff
-                         Bh.setUint8(xh, Rh), Bh.setUint32(xh + 1, this.timeUnits(hh), !0), Bh.setUint16(xh + 5, Qh(bh.backingWidth), !0), Bh.setUint16(xh + 7, Qh(bh.backingHeight), !0), Bh.setUint16(xh + 9, Qh(bh.cssWidth), !0), Bh.setUint16(xh + 11, Qh(bh.cssHeight), !0), Bh.set … [truncated]
+                         iK.setUint8(pK, QK), iK.setUint32(pK + 1, this.timeUnits(KK), !0), iK.setUint16(pK + 5, HK(wK.backingWidth), !0), iK.setUint16(pK + 7, HK(wK.backingHeight), !0), iK.setUint16(pK + 9, HK(wK.cssWidth), !0), iK.setUint16(pK + 11, HK(wK.cssHeight), !0), iK.set … [truncated]
```

#### 2738. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31806` → after: `L31806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31806) · [Before (L31806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31806)

```diff
-                         this.view.setUint8(kh, Wh), this.view.setUint32(kh + 1, this.timeUnits(hh), !0), this.view.setUint8(kh + 5, bh), this.view.setUint8(kh + 6, (Bh ? Kh : 0) | (xh ? mh : 0) | (Vh ? wh : 0)), this.length += Xh
+                         this.view.setUint8(AK, vK), this.view.setUint32(AK + 1, this.timeUnits(KK), !0), this.view.setUint8(AK + 5, wK), this.view.setUint8(AK + 6, (iK ? PK : 0) | (pK ? uK : 0) | (aK ? YK : 0)), this.length += cK
```

#### 2739. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31828` → after: `L31828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31828) · [Before (L31828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31828)

```diff
-                       if (Bh < Oh || Bh > kh || bh.getUint32(0, !0) !== Vh) throw new Error(`Not a version ${Oh}-${kh} replay telemetry chunk`);
+                       if (iK < XK || iK > AK || wK.getUint32(0, !0) !== aK) throw new Error(`Not a version ${XK}-${AK} replay telemetry chunk`);
```

#### 2740. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31858` → after: `L31858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31858) · [Before (L31858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31858)

```diff
-                             renderer: null !== (Ih = ih[bh.getUint8(dh + 15)]) && void 0 !== Ih ? Ih : "unknown",
+                             renderer: null !== (CK = IK[wK.getUint8(bK + 15)]) && void 0 !== CK ? CK : "unknown",
```

#### 2741. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31867` → after: `L31867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31867) · [Before (L31867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31867)

```diff
-                             event: null !== (Jh = Yh[bh.getUint8(dh + 5)]) && void 0 !== Jh ? Jh : "none"
+                             event: null !== (DK = LK[wK.getUint8(bK + 5)]) && void 0 !== DK ? DK : "none"
```

#### 2742. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31874` → after: `L31874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31874) · [Before (L31874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31874)

```diff
-                           if (hh !== Wh || !Lh.inputRecorded) throw new Error(`Unknown replay telemetry record type ${hh} at byte ${dh}`);
+                           if (KK !== vK || !hK.inputRecorded) throw new Error(`Unknown replay telemetry record type ${KK} at byte ${bK}`);
```

#### 2743. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31880` → after: `L31880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31880) · [Before (L31880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31880)

```diff
-                               code: null !== (Sh = xh.b[bh.getUint8(dh + 5)]) && void 0 !== Sh ? Sh : xh.b[0],
+                               code: null !== (JK = pK.e[wK.getUint8(bK + 5)]) && void 0 !== JK ? JK : pK.e[0],
```

#### 2744. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31890` → after: `L31890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31890) · [Before (L31890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31890)

```diff
-                   }, 10080: (hh, bh, Bh) => {
+                   }, 10327: (KK, wK, iK) => {
```

#### 2745. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31899-L31900` → after: `L31899-L31900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31899-L31900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31899-L31900) · [Before (L31899-L31900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31899-L31900)

```diff
-                               vh = null !== (Bh = bh[hh]) && void 0 !== Bh ? Bh : bh[hh] = {},
-                               Zh = (null !== (xh = vh[Vh]) && void 0 !== xh ? xh : 0) + Oh;
+                               VK = null !== (iK = wK[KK]) && void 0 !== iK ? iK : wK[KK] = {},
+                               rK = (null !== (pK = VK[aK]) && void 0 !== pK ? pK : 0) + XK;
```

#### 2746. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31913-L31918` → after: `L31913-L31918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31913-L31918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31913-L31918) · [Before (L31913-L31918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31913-L31918)

```diff
-                       C: () => Ch,
-                       G: () => Zh,
-                       K: () => Th,
-                       N: () => Yh,
-                       P: () => fh,
-                       R: () => th,
+                       $: () => pK,
+                       B: () => IK,
+                       F: () => vK,
+                       J: () => gK,
+                       M: () => rK,
+                       O: () => sK,
```

#### 2747. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31920-L31926` → after: `L31920-L31928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31920-L31928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31920-L31928) · [Before (L31920-L31926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31920-L31926)

```diff
-                       T: () => xh,
-                       d: () => Kh,
-                       h: () => Oh,
-                       k: () => lh,
-                       n: () => dh,
-                       q: () => Lh,
-                       t: () => Xh,
+                       U: () => RK,
+                       W: () => tK,
+                       _: () => uK,
+                       c: () => PK,
+                       f: () => XK,
+                       j: () => qK,
+                       l: () => bK,
+                       p: () => hK,
+                       s: () => cK,
```

#### 2748. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31928-L31930` → after: `L31930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31930) · [Before (L31928-L31930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31928-L31930)

```diff
-                       x: () => Ih,
-                       y: () => ih,
-                       z: () => Wh
+                       y: () => CK
```

#### 2749. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31952` → after: `L31952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31952) · [Before (L31952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31952)

```diff
-                           Oh[xh] = Math.min(Oh[xh], kh), vh[xh] = Math.max(vh[xh], kh), Zh[xh].set(kh, (null !== (oh = Zh[xh].get(kh)) && void 0 !== oh ? oh : 0) + bh[Vh]);
+                           XK[pK] = Math.min(XK[pK], AK), VK[pK] = Math.max(VK[pK], AK), rK[pK].set(AK, (null !== (UK = rK[pK].get(AK)) && void 0 !== UK ? UK : 0) + wK[aK]);
```

#### 2750. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31965` → after: `L31965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31965) · [Before (L31965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31965)

```diff
-                               const Bh = null !== (Hh = Zh[hh].get(bh ? Oh[hh] : vh[hh])) && void 0 !== Hh ? Hh : 0,
+                               const iK = null !== (jK = rK[KK].get(wK ? XK[KK] : VK[KK])) && void 0 !== jK ? jK : 0,
```

#### 2751. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31978` → after: `L31978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R31978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L31978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L31978) · [Before (L31978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L31978)

```diff
-                         for (const xh of null !== (th = Rh[kh].get(fh)) && void 0 !== th ? th : []) {
+                         for (const pK of null !== (tK = QK[AK].get(RK)) && void 0 !== tK ? tK : []) {
```

#### 2752. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32087` → after: `L32087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32087) · [Before (L32087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32087)

```diff
-                       fh = `rgb(${th.join(", ")})`;
+                       RK = `rgb(${tK.join(", ")})`;
```

#### 2753. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32128` → after: `L32128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32128) · [Before (L32128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32128)

```diff
-                       return `linear-gradient(to right, ${Array.from({length:ph},((Bh,xh)=>{var Vh;return`
+                       return `linear-gradient(to right, ${Array.from({length:NK},((iK,pK)=>{var aK;return`
```

#### 2754. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32139` → after: `L32139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32139) · [Before (L32139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32139)

```diff
-                       return `linear-gradient(to right, ${Hh.map(((hh,bh)=>`rgb(${hh[0]}, ${hh[1]}, ${hh[2]}) ${bh/(Hh.length-1)*100}%`)).join(", ")})`
+                       return `linear-gradient(to right, ${jK.map(((KK,wK)=>`rgb(${KK[0]}, ${KK[1]}, ${KK[2]}) ${wK/(jK.length-1)*100}%`)).join(", ")})`
```

#### 2755. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32141` → after: `L32141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32141) · [Before (L32141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32141)

```diff
-                   }, 8657: (hh, bh, Bh) => {
+                   }, 8914: (KK, wK, iK) => {
```

#### 2756. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32143` → after: `L32143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32143) · [Before (L32143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32143)

```diff
-                       $: () => lh,
+                       A: () => MK,
```

#### 2757. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32149-L32153` → after: `L32151-L32154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32151-L32154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32151-L32154) · [Before (L32149-L32153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32149-L32153)

```diff
-                       Q: () => Jh,
-                       U: () => nh,
-                       Y: () => Zh,
-                       b: () => Rh,
-                       cb: () => Oh,
+                       P: () => WK,
+                       R: () => rK,
+                       T: () => qK,
+                       W: () => XK,
```

#### 2758. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32155-L32158` → after: `L32156-L32159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32156-L32159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32156-L32159) · [Before (L32155-L32158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32155-L32158)

```diff
-                       f: () => Qh,
-                       h: () => Ch,
-                       l: () => Ih,
-                       o: () => ph,
+                       g: () => IK,
+                       j: () => HK,
+                       n: () => gK,
+                       r: () => CK,
```

#### 2759. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32160-L32161` → after: `L32161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32161) · [Before (L32160-L32161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32160-L32161)

```diff
-                       v: () => ah,
-                       z: () => dh
+                       w: () => hK
```

#### 2760. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32172` → after: `L32172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32172) · [Before (L32172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32172)

```diff
-                         Bh = Date.parse(`${hh.endDay}T00:00:00Z`);
+                         iK = Date.parse(`${KK.endDay}T00:00:00Z`);
```

#### 2761. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32223` → after: `L32223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32223) · [Before (L32223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32223)

```diff
-                         const Oh = Math.max(null !== (Bh = bh.value) && void 0 !== Bh ? Bh : 0, null !== (xh = bh.comparisonValue) && void 0 !== xh ? xh : 0, null !== (Vh = null === (kh = bh.comparisonBand) || void 0 === kh ? void 0 : kh[1]) && void 0 !== Vh ? Vh : 0);
+                         const XK = Math.max(null !== (iK = wK.value) && void 0 !== iK ? iK : 0, null !== (pK = wK.comparisonValue) && void 0 !== pK ? pK : 0, null !== (aK = null === (AK = wK.comparisonBand) || void 0 === AK ? void 0 : AK[1]) && void 0 !== aK ? aK : 0);
```

#### 2762. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32229` → after: `L32229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32229) · [Before (L32229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32229)

```diff
-                           Oh = Bh ? hh : Math.round(hh);
+                           XK = iK ? KK : Math.round(KK);
```

#### 2763. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32248` → after: `L32248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32248) · [Before (L32248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32248)

```diff
-                         xh = bh ? Bh : Math.max(1, Bh);
+                         pK = wK ? iK : Math.max(1, iK);
```

#### 2764. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32293` → after: `L32293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32293) · [Before (L32293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32293)

```diff
-                       return null !== (Bh = null === (xh = hh[bh]) || void 0 === xh ? void 0 : xh.percent) && void 0 !== Bh ? Bh : null
+                       return null !== (iK = null === (pK = KK[wK]) || void 0 === pK ? void 0 : pK.percent) && void 0 !== iK ? iK : null
```

#### 2765. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32306` → after: `L32306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32306) · [Before (L32306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32306)

```diff
-                       return `${Math.round(hh)}%`
+                       return `${Math.round(KK)}%`
```

#### 2766. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32310` → after: `L32310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32310) · [Before (L32310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32310)

```diff
-                       return `${hh.toFixed(1)}%`
+                       return `${KK.toFixed(1)}%`
```

#### 2767. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32314` → after: `L32314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32314) · [Before (L32314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32314)

```diff
-                       return hh >= bh ? `${hh}m+` : `${hh}m`
+                       return KK >= wK ? `${KK}m+` : `${KK}m`
```

#### 2768. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32343` → after: `L32343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32343) · [Before (L32343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32343)

```diff
-                       if (bh < 60) return `${bh}s`;
+                       if (wK < 60) return `${wK}s`;
```

#### 2769. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32345-L32346` → after: `L32345-L32346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32345-L32346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32345-L32346) · [Before (L32345-L32346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32345-L32346)

```diff
-                       if (Bh < 60) return `${Bh}m ${bh%60}s`;
-                       return `${Math.floor(Bh/60)}h ${Bh%60}m`
+                       if (iK < 60) return `${iK}m ${wK%60}s`;
+                       return `${Math.floor(iK/60)}h ${iK%60}m`
```

#### 2770. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32348` → after: `L32348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32348) · [Before (L32348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32348)

```diff
-                   }, 10157: (hh, bh, Bh) => {
+                   }, 10426: (KK, wK, iK) => {
```

#### 2771. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32394` → after: `L32394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32394) · [Before (L32394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32394)

```diff
-                   }, 8533: (hh, bh, Bh) => {
+                   }, 8773: (KK, wK, iK) => {
```

#### 2772. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32396-L32398` → after: `L32396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32396) · [Before (L32396-L32398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32396-L32398)

```diff
-                       B: () => Hh,
-                       C: () => th,
-                       D: () => kh,
+                       A: () => jK,
```

#### 2773. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32400-L32405` → after: `L32398-L32404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32398-L32404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32398-L32404) · [Before (L32400-L32405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32400-L32405)

```diff
-                       H: () => Rh,
-                       b: () => Oh,
-                       f: () => Vh,
-                       j: () => oh,
-                       l: () => Wh,
-                       p: () => fh,
+                       I: () => AK,
+                       L: () => VK,
+                       P: () => QK,
+                       d: () => XK,
+                       g: () => aK,
+                       i: () => UK,
+                       m: () => vK,
```

#### 2774. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32407-L32408` → after: `L32406-L32408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32406-L32408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32406-L32408) · [Before (L32407-L32408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32407-L32408)

```diff
-                       u: () => xh,
-                       y: () => Th
+                       s: () => rK,
+                       t: () => pK,
+                       x: () => sK
```

#### 2775. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32447` → after: `L32447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32447) · [Before (L32447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32447)

```diff
-                   }, 10084: () => {}, 10205: () => {}, 10132: () => {}, 10038: hh => {
+                   }, 10335: () => {}, 10485: () => {}, 10394: () => {}, 10278: KK => {
```

#### 2776. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32449` → after: `L32449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32449) · [Before (L32449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32449)

```diff
-                   }, 10042: hh => {
+                   }, 10282: KK => {
```

#### 2777. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32451` → after: `L32451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32451) · [Before (L32451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32451)

```diff
-                   }, 10045: hh => {
+                   }, 10286: KK => {
```

#### 2778. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32453` → after: `L32453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32453) · [Before (L32453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32453)

```diff
-                   }, 8616: (hh, bh, Bh) => {
+                   }, 8877: (KK, wK, iK) => {
```

#### 2779. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32455` → after: `L32455-L32456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32455-L32456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32455-L32456) · [Before (L32455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32455)

```diff
-                       b: () => vh,
+                       A: () => vK,
+                       c: () => VK,
```

#### 2780. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32457` → after: `L32458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32458) · [Before (L32457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32457)

```diff
-                       g: () => xh,
+                       e: () => pK,
```

#### 2781. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32459-L32462` → after: `L32460-L32462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32460-L32462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32460-L32462) · [Before (L32459-L32462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32459-L32462)

```diff
-                       k: () => oh,
-                       n: () => Vh,
-                       o: () => kh,
-                       s: () => Rh,
+                       i: () => UK,
+                       m: () => aK,
+                       q: () => AK,
```

#### 2782. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32483` → after: `L32483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32483) · [Before (L32483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32483)

```diff
-                         if ("string" !== typeof xh) return `${Bh} isn't text.`;
+                         if ("string" !== typeof pK) return `${iK} isn't text.`;
```

#### 2783. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32492` → after: `L32492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32492) · [Before (L32492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32492)

```diff
-                           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
+                           if (KK.length > VK) return `The pack has more than ${VK} .wgsl files.`;
```

#### 2784. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32500` → after: `L32500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32500) · [Before (L32500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32500)

```diff
-                             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
+                             if (wK.has(iK)) return `The pack has two files at ${iK}.`;
```

#### 2785. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32503` → after: `L32503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32503) · [Before (L32503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32503)

```diff
-                           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
+                           return vK(KK) > XK ? `The pack's .wgsl files are over ${XK/1024} KB in total.` : null
```

#### 2786. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32528-L32531` → after: `L32528-L32531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32528-L32531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32528-L32531) · [Before (L32528-L32531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32528-L32531)

```diff
-                       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
-                       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
-                       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
-                       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
+                       if (!KK.toLowerCase().endsWith(".wgsl")) return `${KK} isn't a .wgsl file.`;
+                       if (KK.length > rK) return `A file path is over ${rK} characters.`;
+                       if (KK.includes("\\") || /[\u0000-\u001f]/.test(KK)) return `${KK} isn't a valid file path.`;
+                       return KK.split("/").some((KK => "" === KK || "." === KK || ".." === KK)) ? `${KK} isn't a valid file path.` : null
```

#### 2787. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L32564` → after: `L32564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R32564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L32564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L32564) · [Before (L32564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/119.js#L32564)

```diff
-                           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
+                           return (wK[iK]?.numAnimStates ?? 0) > 1 && !VK.has(pK) ? pK : KK
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/120.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/120.js#L4)

```diff
-   8351: (hh, bh, Bh) => {
+   8609: (KK, wK, iK) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (102 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L4)

```diff
-   8437: (hh, bh, Bh) => {
+   8683: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L6-L7)

```diff
-       e: () => fh,
-       i: () => Xh
+       d: () => RK,
+       g: () => cK
```

#### 3. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L9)

```diff
-     var xh = Bh(1326),
+     var pK = iK(1340),
```

#### 4. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L11-L17` → after: `L11-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L11-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L11-L17) · [Before (L11-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L11-L17)

```diff
-       kh = Bh(52),
-       Oh = Bh(1467),
-       vh = Bh(8443),
-       Zh = Bh(2601),
-       Rh = Bh(4869),
-       nh = Bh(8451),
-       oh = Bh(1364);
+       AK = iK(59),
+       XK = iK(1496),
+       VK = iK(8685),
+       rK = iK(2713),
+       QK = iK(4996),
+       WK = iK(8691),
+       UK = iK(1368);
```

#### 5. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L35)

```diff
-           "--word-delay": `${bh.delayMs}ms`
+           "--word-delay": `${wK.delayMs}ms`
```

#### 6. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L37-L38) · [Before (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L37-L38)

```diff
-         children: (0, oh.jsx)(vh.d, {
-           text: "icon" === bh.kind ? `[[${bh.icon}]]` : bh.text
+         children: (0, UK.jsx)(VK.b, {
+           text: "icon" === wK.kind ? `[[${wK.icon}]]` : wK.text
```

#### 7. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L49) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L49)

```diff
-       } = (0, Oh.D)(), xh = (0, kh.useMemo)((() => (0, nh.d)((0, nh.e)(bh).plan.pieces)), [bh, Bh.code]);
+       } = (0, XK.C)(), pK = (0, AK.useMemo)((() => (0, WK.d)((0, WK.f)(wK).plan.pieces)), [wK, iK.code]);
```

#### 8. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L54) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L54)

```diff
-         children: [bh.speakerName && (0, oh.jsx)(Zh.c, {
+         children: [wK.speakerName && (0, UK.jsx)(rK.b, {
```

#### 9. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L82)

```diff
-   8443: (hh, bh, Bh) => {
+   8685: (KK, wK, iK) => {
```

#### 10. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L84)

```diff
-       d: () => vh
+       b: () => VK
```

#### 11. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L86-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L86-L89) · [Before (L86-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L86-L89)

```diff
-     var xh = Bh(52),
-       Vh = Bh(429),
-       kh = Bh(2802),
-       Oh = Bh(1364);
+     var pK = iK(59),
+       aK = iK(438),
+       AK = iK(2908),
+       XK = iK(1368);
```

#### 12. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L97-L98) · [Before (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L97-L98)

```diff
-       return (0, Vh.Hc)(bh).forEach(((hh, bh) => {
-         if ("string" === typeof hh || !(0, kh.g)(hh.icon)) return void(vh += "string" === typeof hh ? hh : hh.icon);
+       return (0, aK.Nc)(wK).forEach(((KK, wK) => {
+         if ("string" === typeof KK || !(0, AK.h)(KK.icon)) return void(VK += "string" === typeof KK ? KK : KK.icon);
```

#### 13. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L119)

```diff
-   8358: (hh, bh, Bh) => {
+   8611: (KK, wK, iK) => {
```

#### 14. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L121-L122` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L121-L122) · [Before (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L121-L122)

```diff
-       f: () => Kh,
-       e: () => Xh
+       c: () => PK,
+       b: () => cK
```

#### 15. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L124-L128` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L124-L128) · [Before (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L124-L128)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1910),
-       kh = Bh(2601),
-       Oh = Bh(8367),
-       vh = Bh(1364);
+     var pK = iK(59),
+       aK = iK(1966),
+       AK = iK(2713),
+       XK = iK(8614),
+       VK = iK(1368);
```

#### 16. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L138)

```diff
-         oh = bh.NV,
+         UK = wK.Ha,
```

#### 17. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L142-L143` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L142-L143) · [Before (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L142-L143)

```diff
-         } = null !== bh && void 0 !== bh ? bh : {},
-         Hh = (0, Oh.i)();
+         } = null !== wK && void 0 !== wK ? wK : {},
+         jK = (0, XK.d)();
```

#### 18. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L168)

```diff
-               "--rotation": `${Th}deg`
+               "--rotation": `${sK}deg`
```

#### 19. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L179)

```diff
-             children: (0, vh.jsx)(kh.c, {
+             children: (0, VK.jsx)(AK.b, {
```

#### 20. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L186) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L186)

```diff
-             children: (0, vh.jsx)(kh.c, {
+             children: (0, VK.jsx)(AK.b, {
```

#### 21. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L193) · [Before (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L193)

```diff
-     var Rh = Bh(1326),
+     var QK = iK(1340),
```

#### 22. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L205) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L205)

```diff
-           Th = bh.sV,
+           sK = wK.ba,
```

#### 23. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L209-L211` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L209-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L209-L211) · [Before (L209-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L209-L211)

```diff
-             qV: fh
-           } = null !== bh && void 0 !== bh ? bh : {},
-           Xh = (0, Oh.i)();
+             Ca: RK
+           } = null !== wK && void 0 !== wK ? wK : {},
+           cK = (0, XK.d)();
```

#### 24. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L218-L219` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L218-L219) · [Before (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L218-L219)

```diff
-               Oh = null !== (hh = kh.timeRemaining) && void 0 !== hh ? hh : 0,
-               vh = null !== (bh = kh.FV) && void 0 !== bh ? bh : 1,
+               XK = null !== (KK = AK.timeRemaining) && void 0 !== KK ? KK : 0,
+               VK = null !== (wK = AK.Na) && void 0 !== wK ? wK : 1,
```

#### 25. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L221) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L221)

```diff
-             Vh.current.style.strokeDashoffset = `${Rh}`, Bh.current && (Bh.current.style.opacity = Oh > 0 ? "1" : "0"), Zh.current && Th && (Zh.current.textContent = `${(Oh/1e3).toFixed(1)}s`)
+             aK.current.style.strokeDashoffset = `${QK}`, iK.current && (iK.current.style.opacity = XK > 0 ? "1" : "0"), rK.current && sK && (rK.current.textContent = `${(XK/1e3).toFixed(1)}s`)
```

#### 26. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L234) · [Before (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L234)

```diff
-               "--rotation": `${th}deg`
+               "--rotation": `${tK}deg`
```

#### 27. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L262) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L262)

```diff
-               children: (0, vh.jsx)(kh.c, {
+               children: (0, VK.jsx)(AK.b, {
```

#### 28. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L273) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L273)

```diff
-             children: [(0, vh.jsx)(kh.c, {
+             children: [(0, VK.jsx)(AK.b, {
```

#### 29. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L293) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L293)

```diff
-           Wh = (0, Oh.i)();
+           vK = (0, XK.d)();
```

#### 30. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L300-L301) · [Before (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L300-L301)

```diff
-               const hh = 100 * (bh.catchZonePosition - bh.cV / 2);
-               Bh.current.style.left = `${hh}%`, Bh.current.style.width = 100 * bh.cV + "%", bh.isCatching !== Rh.current && (Rh.current = bh.isCatching, bh.isCatching ? Bh.current.classList.add("catching") : Bh.current.classList.remove("catching"))
+               const KK = 100 * (wK.catchZonePosition - wK.Ja / 2);
+               iK.current.style.left = `${KK}%`, iK.current.style.width = 100 * wK.Ja + "%", wK.isCatching !== QK.current && (QK.current = wK.isCatching, wK.isCatching ? iK.current.classList.add("catching") : iK.current.classList.remove("catching"))
```

#### 31. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L312) · [Before (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L312)

```diff
-             children: (0, vh.jsx)(kh.c, {
+             children: (0, VK.jsx)(AK.b, {
```

#### 32. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L328) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L328)

```diff
-                 children: oh && (0, vh.jsx)(kh.c, {
+                 children: UK && (0, VK.jsx)(AK.b, {
```

#### 33. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L341) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L341)

```diff
-     var Hh = Bh(419);
+     var jK = iK(430);
```

#### 34. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L348) · [Before (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L348)

```diff
-           Zh = bh.rV,
+           rK = wK.Fa,
```

#### 35. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L353) · [Before (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L353)

```diff
-           } = null !== bh && void 0 !== bh ? bh : {},
+           } = null !== wK && void 0 !== wK ? wK : {},
```

#### 36. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L356) · [Before (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L356)

```diff
-           th = (0, Oh.i)();
+           tK = (0, XK.d)();
```

#### 37. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L374) · [Before (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L374)

```diff
-               "--rotation": `${oh}deg`
+               "--rotation": `${UK}deg`
```

#### 38. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L377) · [Before (L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L377)

```diff
-           children: [Rh && (0, vh.jsx)(kh.c, {
+           children: [QK && (0, VK.jsx)(AK.b, {
```

#### 39. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L387-L388` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L387-L388) · [Before (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L387-L388)

```diff
-                 left: `${Wh}%`,
-                 width: `${Th}%`
+                 left: `${vK}%`,
+                 width: `${sK}%`
```

#### 40. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L396) · [Before (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L396)

```diff
-             children: (0, vh.jsx)(kh.c, {
+             children: (0, VK.jsx)(AK.b, {
```

#### 41. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L407) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L407)

```diff
-           [Vh, Zh] = (0, xh.useState)((() => new Array(bh.MV).fill("pending"))),
+           [aK, rK] = (0, pK.useState)((() => new Array(wK.ya).fill("pending"))),
```

#### 42. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/121.js#L409) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/121.js#L409)

```diff
-             const hh = bh.hk;
+             const KK = wK.ma;
```
