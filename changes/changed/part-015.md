# Changed — Bundle Modifications Report (Part 015 / 140)

- **Updated at**: `2026-12-30T17:35 JST`
- **Part**: `15 / 140` (**412** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (49qi7v.a32b8f7a → damc28.c01b215b · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (2827 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1263. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14967-L14983` → after: `L14967-L14983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14967-L14983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14967-L14983) · [Before (L14967-L14983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L14967-L14983)

```diff
-             score: (WK - mP) * aK
-           }
-         }
-         const ru = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           Qu = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function Wu(KK, wK) {
-           var iK, pK, aK, AK;
-           if (! function(KK) {
-               var wK, iK, pK, aK;
-               const AK = KK.worldCode;
-               return [...(null !== (wK = null === AK || void 0 === AK ? void 0 : AK.functions) && void 0 !== wK ? wK : []).map((KK => KK.name)), ...(null !== (iK = null === AK || void 0 === AK ? void 0 : AK.constants) && void 0 !== iK ? iK : []).map((KK => KK.name)), ...(null !== … [truncated]
-             }(KK)) return null;
-           const XK = KK.heatmaps.some((KK => KK.players.totalCount > 0 || KK.events.some((KK => KK.heatmap.totalCount > 0)))),
-             VK = KK.missing.some((KK => xP.test(KK)));
-           if ((null !== (iK = null === (pK = KK.flow) || void 0 === pK ? void 0 : pK.edges.length) && void 0 !== iK ? iK : 0) > 0 || wK.progressions.length > 0 || XK || VK) return null;
- ... (1 more removed lines; see GitHub link above)
+             score: (Cw - FM) * Kw
+           }
+         }
+         const Hn = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           bn = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function mn(ww, dw) {
+           var xw, sw, Kw, ow;
+           if (! function(ww) {
+               var dw, xw, sw, Kw;
+               const ow = ww.worldCode;
+               return [...(null !== (dw = null === ow || void 0 === ow ? void 0 : ow.functions) && void 0 !== dw ? dw : []).map((ww => ww.name)), ...(null !== (xw = null === ow || void 0 === ow ? void 0 : ow.constants) && void 0 !== xw ? xw : []).map((ww => ww.name)), ...(null !== … [truncated]
+             }(ww)) return null;
+           const vw = ww.heatmaps.some((ww => ww.players.totalCount > 0 || ww.events.some((ww => ww.heatmap.totalCount > 0)))),
+             Ow = ww.missing.some((ww => RM.test(ww)));
+           if ((null !== (xw = null === (sw = ww.flow) || void 0 === sw ? void 0 : sw.edges.length) && void 0 !== xw ? xw : 0) > 0 || dw.progressions.length > 0 || vw || Ow) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1264. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14986` → after: `L14986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14986) · [Before (L14986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L14986)

```diff
-             line: kU(KK.worldCode, rK),
+             line: wb(ww.worldCode, Ww),
```

#### 1265. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14991-L15004` → after: `L14991-L15004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14991-L15004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14991-L15004) · [Before (L14991-L15004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L14991-L15004)

```diff
-         function Uu(KK) {
-           var wK, iK, pK, aK;
-           const AK = Hs(KK),
-             XK = null !== (wK = null === (iK = KK.stats) || void 0 === iK ? void 0 : iK.rankingWindow.uniquePlayers) && void 0 !== wK ? wK : 0,
-             VK = XK >= eP && XK < fP,
-             rK = VK ? eP : fP,
-             QK = function(KK, wK) {
-               return KK.flatMap((KK => {
-                 const iK = pu(KK, wK);
-                 if (null === iK) return [];
-                 const pK = KK.later.map((KK => pu(KK, wK))).filter((KK => null !== KK && KK.lost >= iK.lost * kP)).sort(((KK, wK) => wK.lost - KK.lost))[0];
-                 return [void 0 === pK ? iK : {
-                   ...iK,
-                   next: pK
+         function Dn(ww) {
+           var dw, xw, sw, Kw;
+           const ow = pm(ww),
+             vw = null !== (dw = null === (xw = ww.stats) || void 0 === xw ? void 0 : xw.rankingWindow.uniquePlayers) && void 0 !== dw ? dw : 0,
+             Ow = vw >= rM && vw < uM,
+             Ww = Ow ? rM : uM,
+             Sw = function(ww, dw) {
+               return ww.flatMap((ww => {
+                 const xw = vn(ww, dw);
+                 if (null === xw) return [];
+                 const sw = ww.later.map((ww => vn(ww, dw))).filter((ww => null !== ww && ww.lost >= xw.lost * LM)).sort(((ww, dw) => dw.lost - ww.lost))[0];
+                 return [void 0 === sw ? xw : {
+                   ...xw,
+                   next: sw
```

#### 1266. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15006-L15011` → after: `L15006-L15011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15006-L15011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15006-L15011) · [Before (L15006-L15011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15006-L15011)

```diff
-               })).sort(((KK, wK) => wK.score - KK.score)).slice(0, EP)
-             }([...Ku(KK, AK, rK), ...iu(KK, rK)], rK),
-             WK = null !== (pK = VK ? function(KK, wK, iK) {
-               var pK, aK;
-               const AK = jv(null !== (pK = null === (aK = KK.playerTotals) || void 0 === aK ? void 0 : aK.playerTotals) && void 0 !== pK ? pK : {}, wK)[0];
-               if (void 0 === AK) return null;
+               })).sort(((ww, dw) => dw.score - ww.score)).slice(0, BM)
+             }([...xn(ww, ow, Ww), ...Kn(ww, Ww)], Ww),
+             Cw = null !== (sw = Ow ? function(ww, dw, xw) {
+               var sw, Kw;
+               const ow = Mb(null !== (sw = null === (Kw = ww.playerTotals) || void 0 === Kw ? void 0 : Kw.playerTotals) && void 0 !== sw ? sw : {}, dw)[0];
+               if (void 0 === ow) return null;
```

#### 1267. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15013-L15014` → after: `L15013-L15014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15013-L15014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15013-L15014) · [Before (L15013-L15014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15013-L15014)

```diff
-                 eventType: XK
-               } = AK, VK = AK.values.map((KK => {
+                 eventType: vw
+               } = ow, Ow = ow.values.map((ww => {
```

#### 1268. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15016-L15018` → after: `L15016-L15018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15016-L15018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15016-L15018) · [Before (L15016-L15018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15016-L15018)

```diff
-                   value: wK,
-                   players: iK
-                 } = KK;
+                   value: dw,
+                   players: xw
+                 } = ww;
```

#### 1269. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15020-L15021` → after: `L15020-L15021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15020-L15021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15020-L15021) · [Before (L15020-L15021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15020-L15021)

```diff
-                   name: nP(XK, wK),
-                   players: iK
+                   name: wn(vw, dw),
+                   players: xw
```

#### 1270. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15023-L15025` → after: `L15023-L15025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15023-L15025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15023-L15025) · [Before (L15023-L15025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15023-L15025)

```diff
-               })), rK = {
-                 gameCategory: AK.gameCategory,
-                 eventType: XK,
+               })), Ww = {
+                 gameCategory: ow.gameCategory,
+                 eventType: vw,
```

#### 1271. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15027-L15029` → after: `L15027-L15029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15027-L15029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15027-L15029) · [Before (L15027-L15029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15027-L15029)

```diff
-               }, QK = au(XK, "number", VK, wK, iK, rK), WK = AK.steps.filter((KK => KK.from.players >= lP && 1 - KK.share > yP)).sort(((KK, wK) => KK.share - wK.share || wK.lost - KK.lost))[0];
-               return "ladder" !== (null === QK || void 0 === QK ? void 0 : QK.kind) || void 0 === WK ? QK : {
-                 ...QK,
+               }, Sw = On(vw, "number", Ow, dw, xw, Ww), Cw = ow.steps.filter((ww => ww.from.players >= gM && 1 - ww.share > zM)).sort(((ww, dw) => ww.share - dw.share || dw.lost - ww.lost))[0];
+               return "ladder" !== (null === Sw || void 0 === Sw ? void 0 : Sw.kind) || void 0 === Cw ? Sw : {
+                 ...Sw,
```

#### 1272. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15031-L15035` → after: `L15031-L15035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15031-L15035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15031-L15035) · [Before (L15031-L15035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15031-L15035)

```diff
-                   from: nP(XK, WK.from.value),
-                   to: nP(XK, WK.to.value),
-                   fromPlayers: WK.from.players,
-                   reached: WK.reached,
-                   isOrLater: WK.reached > WK.to.players
+                   from: wn(vw, Cw.from.value),
+                   to: wn(vw, Cw.to.value),
+                   fromPlayers: Cw.from.players,
+                   reached: Cw.reached,
+                   isOrLater: Cw.reached > Cw.to.players
```

#### 1273. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15038-L15045` → after: `L15038-L15045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15038-L15045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15038-L15045) · [Before (L15038-L15045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15038-L15045)

```diff
-             }(KK, rK, XK) : null) && void 0 !== pK ? pK : 0 === QK.length ? function(KK, wK, iK) {
-               var pK, aK;
-               let AK = null;
-               const XK = null !== (pK = null === (aK = KK.playerTotals) || void 0 === aK ? void 0 : aK.playerTotals) && void 0 !== pK ? pK : {};
-               return (0, gr.c)(XK, ((KK, pK, aK) => {
-                 if (!ZP.test(pK)) return;
-                 const XK = au(pK, "players", Object.entries(aK).map((KK => {
-                   let [wK, iK] = KK;
+             }(ww, Ww, vw) : null) && void 0 !== sw ? sw : 0 === Sw.length ? function(ww, dw, xw) {
+               var sw, Kw;
+               let ow = null;
+               const vw = null !== (sw = null === (Kw = ww.playerTotals) || void 0 === Kw ? void 0 : Kw.playerTotals) && void 0 !== sw ? sw : {};
+               return (0, fW.c)(vw, ((ww, sw, Kw) => {
+                 if (!QM.test(sw)) return;
+                 const vw = On(sw, "players", Object.entries(Kw).map((ww => {
+                   let [dw, xw] = ww;
```

#### 1274. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15047-L15048` → after: `L15047-L15048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15047-L15048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15047-L15048) · [Before (L15047-L15048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15047-L15048)

```diff
-                     name: wK,
-                     players: iK
+                     name: dw,
+                     players: xw
```

#### 1275. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15050-L15052` → after: `L15050-L15052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15050-L15052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15050-L15052) · [Before (L15050-L15052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15050-L15052)

```diff
-                 })).sort(((KK, wK) => wK.players - KK.players)), wK, iK, {
-                   gameCategory: KK,
-                   eventType: pK,
+                 })).sort(((ww, dw) => dw.players - ww.players)), dw, xw, {
+                   gameCategory: ww,
+                   eventType: sw,
```

#### 1276. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15055-L15067` → after: `L15055-L15067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15055-L15067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15055-L15067) · [Before (L15055-L15067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15055-L15067)

```diff
-                 "ladder" === (null === XK || void 0 === XK ? void 0 : XK.kind) && (null === AK || XK.values[0].players > AK.values[0].players) && (AK = XK)
-               })), AK
-             }(KK, rK, XK) : null,
-             UK = null === WK ? QK : [WK],
-             vK = Au(KK, AK, rK),
-             sK = null !== (aK = function(KK, wK) {
-               var iK, pK;
-               const aK = null !== (iK = null === (pK = KK.stats) || void 0 === pK ? void 0 : pK.rankingWindow.uniquePlayers) && void 0 !== iK ? iK : 0;
-               if (aK < wK) return null;
-               let AK = null;
-               for (const XK of KK.heatmaps)
-                 for (const iK of XK.events) {
-                   if (!(0, dW.n)(iK.eventType) || null !== (0, qr.i)(iK.eventType, iK.eventValue, KK.worldCode)) continue;
+                 "ladder" === (null === vw || void 0 === vw ? void 0 : vw.kind) && (null === ow || vw.values[0].players > ow.values[0].players) && (ow = vw)
+               })), ow
+             }(ww, Ww, vw) : null,
+             Hw = null === Cw ? Sw : [Cw],
+             bw = Wn(ww, ow, Ww),
+             mw = null !== (Kw = function(ww, dw) {
+               var xw, sw;
+               const Kw = null !== (xw = null === (sw = ww.stats) || void 0 === sw ? void 0 : sw.rankingWindow.uniquePlayers) && void 0 !== xw ? xw : 0;
+               if (Kw < dw) return null;
+               let ow = null;
+               for (const vw of ww.heatmaps)
+                 for (const xw of vw.events) {
+                   if (!(0, rC.l)(xw.eventType) || null !== (0, EW.k)(xw.eventType, xw.eventValue, ww.worldCode)) continue;
```

#### 1277. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15069-L15072` → after: `L15069-L15072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15069-L15072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15069-L15072) · [Before (L15069-L15072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15069-L15072)

```diff
-                     areas: pK,
-                     total: aK
-                   } = os(iK.heatmap), VK = pK[0];
-                   void 0 === VK || aK < wK || VK.count / aK < mP || null !== AK && VK.count <= AK.count || (AK = {
+                     areas: sw,
+                     total: Kw
+                   } = lm(xw.heatmap), Ow = sw[0];
+                   void 0 === Ow || Kw < dw || Ow.count / Kw < FM || null !== ow && Ow.count <= ow.count || (ow = {
```

#### 1278. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15074` → after: `L15074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15074) · [Before (L15074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15074)

```diff
-                     category: XK.gameCategoryId,
+                     category: vw.gameCategoryId,
```

#### 1279. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15076-L15078` → after: `L15076-L15078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15076-L15078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15076-L15078) · [Before (L15076-L15078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15076-L15078)

```diff
-                       x: VK.x,
-                       z: VK.z,
-                       y: VK.busiestY
+                       x: Ow.x,
+                       z: Ow.z,
+                       y: Ow.busiestY
```

#### 1280. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15080-L15083` → after: `L15080-L15083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15080-L15083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15080-L15083) · [Before (L15080-L15083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15080-L15083)

```diff
-                     count: VK.count,
-                     total: aK,
-                     death: "" === iK.eventValue ? null : `${iK.eventType}: ${iK.eventValue}`,
-                     selection: Xu(XK, iK)
+                     count: Ow.count,
+                     total: Kw,
+                     death: "" === xw.eventValue ? null : `${xw.eventType}: ${xw.eventValue}`,
+                     selection: Sn(vw, xw)
```

#### 1281. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15086-L15088` → after: `L15086-L15088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15086-L15088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15086-L15088) · [Before (L15086-L15088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15086-L15088)

```diff
-               return null === AK ? null : {
-                 ...AK,
-                 score: (AK.count / AK.total - mP) * aK
+               return null === ow ? null : {
+                 ...ow,
+                 score: (ow.count / ow.total - FM) * Kw
```

#### 1282. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15090-L15101` → after: `L15090-L15101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15090-L15101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15090-L15101) · [Before (L15090-L15101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15090-L15101)

```diff
-             }(KK, rK)) && void 0 !== aK ? aK : Vu(KK, rK),
-             jK = null !== vK && (0 === UK.length || vK.score > UK[0].score) ? [vK, ...UK] : UK,
-             tK = (null === sK ? jK : [...jK, sK]).map((KK => VK ? {
-               ...KK,
-               fewPlayers: XK
-             } : KK)),
-             RK = Wu(KK, AK);
-           return null === RK ? tK : [...tK, RK]
-         }
- 
-         function vu(KK) {
-           return ` ${KK.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const su=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function ju(KK,wK){const iK=vu(wK);switch(KK.kind){case"step":{const wK=function(KK){var wK,iK;return null!==(wK … [truncated]
+             }(ww, Ww)) && void 0 !== Kw ? Kw : Cn(ww, Ww),
+             Dw = null !== bw && (0 === Hw.length || bw.score > Hw[0].score) ? [bw, ...Hw] : Hw,
+             Yw = (null === mw ? Dw : [...Dw, mw]).map((ww => Ow ? {
+               ...ww,
+               fewPlayers: vw
+             } : ww)),
+             tw = mn(ww, ow);
+           return null === tw ? Yw : [...Yw, tw]
+         }
+ 
+         function Yn(ww) {
+           return ` ${ww.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const tn=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function cn(ww,dw){const xw=Yn(dw);switch(ww.kind){case"step":{const dw=function(ww){var dw,xw;return null!==(dw … [truncated]
```

#### 1283. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15103` → after: `L15103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15103) · [Before (L15103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15103)

```diff
-             wK[1]
+             dw[1]
```

#### 1284. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15106` → after: `L15106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15106) · [Before (L15106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15106)

```diff
-             wK[2]
+             dw[2]
```

#### 1285. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15108` → after: `L15108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15108) · [Before (L15108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15108)

```diff
-           `]}(KK).some((KK=>function(KK,wK){const iK=vu(wK).trim();return""!==iK&&KK.includes(`
+           `]}(ww).some((ww=>function(ww,dw){const xw=Yn(dw).trim();return""!==xw&&ww.includes(`
```

#### 1286. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15110` → after: `L15110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15110) · [Before (L15110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15110)

```diff
-             iK
+             xw
```

#### 1287. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15112` → after: `L15112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15112) · [Before (L15112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15112)

```diff
-           `)}(iK,KK)));return pK(KK.to)||pK(KK.from)&&null!==wK&&iK.includes(`
+           `)}(xw,ww)));return sw(ww.to)||sw(ww.from)&&null!==dw&&xw.includes(`
```

#### 1288. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15114` → after: `L15114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15114) · [Before (L15114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15114)

```diff
-             wK
+             dw
```

#### 1289. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15116` → after: `L15116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15116) · [Before (L15116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15116)

```diff
-           `)}case"deaths":case"place":{const{square:iK}=KK;return function(KK){return[...KK.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((KK=>({x:Number(KK[1]),z:Number(KK[2])})))}(wK).some((KK=>function(KK,wK){return KK.x>=wK.x&&KK.x<wK.x+Os&&KK.z>=w … [truncated]
+           `)}case"deaths":case"place":{const{square:xw}=ww;return function(ww){return[...ww.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((ww=>({x:Number(ww[1]),z:Number(ww[2])})))}(dw).some((ww=>function(ww,dw){return ww.x>=dw.x&&ww.x<dw.x+hm&&ww.z>=d … [truncated]
```

#### 1290. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15118` → after: `L15118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15118) · [Before (L15118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15118)

```diff
-             pK
+             sw
```

#### 1291. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15122` → after: `L15122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15122) · [Before (L15122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15122)

```diff
-             pK
+             sw
```

#### 1292. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15126` → after: `L15126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15126) · [Before (L15126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15126)

```diff
-             pK
+             sw
```

#### 1293. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15130` → after: `L15130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15130) · [Before (L15130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15130)

```diff
-             pK
+             sw
```

#### 1294. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15134` → after: `L15134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15134) · [Before (L15134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15134)

```diff
-             KK
+             ww
```

#### 1295. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15136` → after: `L15136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15136) · [Before (L15136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15136)

```diff
-           `)))}}}function tu(KK,wK,iK){if("young"===iK){var pK;const iK=[KK.reduce(((KK,wK)=>"unseen"!==wK.kind&&(null===KK||wK.score>KK.score)?wK:KK),null),null!==(pK=KK.find((KK=>"unseen"===KK.kind)))&&void 0!==pK?pK:null].find((KK=>null!==KK&&!ju(KK,wK)));return void 0===iK||n … [truncated]
+           `)))}}}function Mn(ww,dw,xw){if("young"===xw){var sw;const xw=[ww.reduce(((ww,dw)=>"unseen"!==dw.kind&&(null===ww||dw.score>ww.score)?dw:ww),null),null!==(sw=ww.find((ww=>"unseen"===ww.kind)))&&void 0!==sw?sw:null].find((ww=>null!==ww&&!cn(ww,dw)));return void 0===xw||n … [truncated]
```

#### 1296. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15138` → after: `L15138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15138) · [Before (L15138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15138)

```diff
-             KK
+             ww
```

#### 1297. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15141` → after: `L15141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15141) · [Before (L15141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15141)

```diff
-             pK[2]
+             sw[2]
```

#### 1298. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15145` → after: `L15145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15145) · [Before (L15145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15145)

```diff
-             KK
+             ww
```

#### 1299. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15148` → after: `L15148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15148) · [Before (L15148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15148)

```diff
-             wK
+             dw
```

#### 1300. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15152` → after: `L15152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15152) · [Before (L15152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15152)

```diff
-             KK.x
+             ww.x
```

#### 1301. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15155` → after: `L15155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15155) · [Before (L15155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15155)

```diff
-             KK.x + iK
+             ww.x + xw
```

#### 1302. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15157` → after: `L15157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15157) · [Before (L15157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15157)

```diff
-             KK.z
+             ww.z
```

#### 1303. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15160` → after: `L15160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15160) · [Before (L15160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15160)

```diff
-             KK.z + iK
+             ww.z + xw
```

#### 1304. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15163` → after: `L15163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15163) · [Before (L15163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15163)

```diff
-             wK ? ` (height y ${KK.y})` : ""
+             dw ? ` (height y ${ww.y})` : ""
```

#### 1305. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15167` → after: `L15167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15167) · [Before (L15167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15167)

```diff
-             KK.x + wK
+             ww.x + dw
```

#### 1306. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15169` → after: `L15169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15169) · [Before (L15169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15169)

```diff
-             KK.z + wK
+             ww.z + dw
```

#### 1307. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15173` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15173) · [Before (L15173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15173)

```diff
-             wK("deaths")
+             dw("deaths")
```

#### 1308. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15175` → after: `L15175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15175) · [Before (L15175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15175)

```diff
-           `];const iK=KK.indexOf(": "),pK=-1===iK?null:function(KK){const wK=KK.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((KK=>""!==KK));return wK.length>0&&wK.length<=3&&wK.every((KK=>/^[A-Za-z]+$/.test(KK)&&!/^[a-z]{3,}ed$/i.test(KK)&&!Yu.test(KK.toLowerCase()) … [truncated]
+           `];const xw=ww.indexOf(": "),sw=-1===xw?null:function(ww){const dw=ww.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((ww=>""!==ww));return dw.length>0&&dw.length<=3&&dw.every((ww=>/^[A-Za-z]+$/.test(ww)&&!/^[a-z]{3,}ed$/i.test(ww)&&!Pn.test(ww.toLowerCase()) … [truncated]
```

#### 1309. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15177` → after: `L15177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15177) · [Before (L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15177)

```diff
-             wK("deaths logged as")
+             dw("deaths logged as")
```

#### 1310. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15181` → after: `L15181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15181) · [Before (L15181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15181)

```diff
-             pK
+             sw
```

#### 1311. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15184` → after: `L15184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15184) · [Before (L15184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15184)

```diff
-             wK("deaths")
+             dw("deaths")
```

#### 1312. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15188` → after: `L15188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15188) · [Before (L15188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15188)

```diff
-             KK.to
+             ww.to
```

#### 1313. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15191` → after: `L15191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15191) · [Before (L15191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15191)

```diff
-             iK("or later")
+             xw("or later")
```

#### 1314. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15195` → after: `L15195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15195) · [Before (L15195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15195)

```diff
-             (0, mA.d)(KK.group)
+             (0, Xo.b)(ww.group)
```

#### 1315. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15197` → after: `L15197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15197) · [Before (L15197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15197)

```diff
-             KK.from
+             ww.from
```

#### 1316. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15200` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15200) · [Before (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15200)

```diff
-             KK.to
+             ww.to
```

#### 1317. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15204` → after: `L15204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15204) · [Before (L15204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15204)

```diff
-             (0, mA.i)(KK.lost)
+             (0, Xo.j)(ww.lost)
```

#### 1318. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15207` → after: `L15207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15207) · [Before (L15207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15207)

```diff
-             iK("of the")
+             xw("of the")
```

#### 1319. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15210` → after: `L15210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15210) · [Before (L15210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15210)

```diff
-             (0, mA.i)(KK.fromPlayers)
+             (0, Xo.j)(ww.fromPlayers)
```

#### 1320. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15213` → after: `L15213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15213) · [Before (L15213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15213)

```diff
-             iK("players who reached")
+             xw("players who reached")
```

#### 1321. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15216` → after: `L15216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15216) · [Before (L15216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15216)

```diff
-             KK.from
+             ww.from
```

#### 1322. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15219` → after: `L15219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15219) · [Before (L15219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15219)

```diff
-             iK("didn't reach")
+             xw("didn't reach")
```

#### 1323. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15222` → after: `L15222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15222) · [Before (L15222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15222)

```diff
-             aK
+             Kw
```

#### 1324. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15224` → after: `L15224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15224) · [Before (L15224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15224)

```diff
-             rK
+             Ww
```

#### 1325. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15227` → after: `L15227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15227) · [Before (L15227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15227)

```diff
-             AK
+             ow
```

#### 1326. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15230` → after: `L15230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15230) · [Before (L15230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15230)

```diff
-             iK("in 100 players who get to")
+             xw("in 100 players who get to")
```

#### 1327. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15233` → after: `L15233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15233) · [Before (L15233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15233)

```diff
-             KK.from
+             ww.from
```

#### 1328. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15236` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15236) · [Before (L15236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15236)

```diff
-             iK("don't get to")
+             xw("don't get to")
```

#### 1329. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15239` → after: `L15239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15239) · [Before (L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15239)

```diff
-             aK
+             Kw
```

#### 1330. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15243` → after: `L15243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15243) · [Before (L15243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15243)

```diff
-             AK
+             ow
```

#### 1331. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15246` → after: `L15246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15246) · [Before (L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15246)

```diff
-             iK("of every 100 players who reach")
+             xw("of every 100 players who reach")
```

#### 1332. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15249` → after: `L15249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15249) · [Before (L15249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15249)

```diff
-             KK.from
+             ww.from
```

#### 1333. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15251` → after: `L15251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15251) · [Before (L15251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15251)

```diff
-             (0, mA.i)(KK.fromPlayers)
+             (0, Xo.j)(ww.fromPlayers)
```

#### 1334. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15253` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15253) · [Before (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15253)

```diff
-             iK("don't reach")
+             xw("don't reach")
```

#### 1335. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15256` → after: `L15256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15256) · [Before (L15256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15256)

```diff
-             aK
+             Kw
```

#### 1336. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15258` → after: `L15258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15258) · [Before (L15258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15258)

```diff
-             (0, mA.i)(KK.fromPlayers - KK.lost)
+             (0, Xo.j)(ww.fromPlayers - ww.lost)
```

#### 1337. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15260` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15260) · [Before (L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15260)

```diff
-             rK
+             Ww
```

#### 1338. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15264` → after: `L15264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15264) · [Before (L15264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15264)

```diff
-             AK
+             ow
```

#### 1339. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15267` → after: `L15267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15267) · [Before (L15267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15267)

```diff
-             iK("of every 100 players who reach")
+             xw("of every 100 players who reach")
```

#### 1340. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15270` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15270) · [Before (L15270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15270)

```diff
-             KK.from
+             ww.from
```

#### 1341. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15273` → after: `L15273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15273) · [Before (L15273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15273)

```diff
-             iK("don't reach")
+             xw("don't reach")
```

#### 1342. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15276` → after: `L15276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15276) · [Before (L15276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15276)

```diff
-             aK
+             Kw
```

#### 1343. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15278` → after: `L15278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15278) · [Before (L15278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15278)

```diff
-               (0, mA.i)(KK.lost)
+               (0, Xo.j)(ww.lost)
```

#### 1344. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15281` → after: `L15281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15281) · [Before (L15281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15281)

```diff
-               iK("of")
+               xw("of")
```

#### 1345. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15284` → after: `L15284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15284) · [Before (L15284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15284)

```diff
-               (0, mA.i)(KK.fromPlayers)
+               (0, Xo.j)(ww.fromPlayers)
```

#### 1346. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15286` → after: `L15286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15286) · [Before (L15286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15286)

```diff
-               rK
+               Ww
```

#### 1347. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15289` → after: `L15289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15289) · [Before (L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15289)

```diff
-             iK("in")
+             xw("in")
```

#### 1348. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15292` → after: `L15292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15292) · [Before (L15292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15292)

```diff
-             KK.category
+             ww.category
```

#### 1349. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15296` → after: `L15296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15296) · [Before (L15296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15296)

```diff
-             (0, mA.i)(KK.count)
+             (0, Xo.j)(ww.count)
```

#### 1350. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15299` → after: `L15299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15299) · [Before (L15299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15299)

```diff
-             iK("of")
+             xw("of")
```

#### 1351. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15302` → after: `L15302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15302) · [Before (L15302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15302)

```diff
-             (0, mA.i)(KK.total)
+             (0, Xo.j)(ww.total)
```

#### 1352. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15304` → after: `L15304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15304) · [Before (L15304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15304)

```diff
-           `:null,XK=Ru(KK.count,KK.total),VK=qu(KK.death,iK);return wK?{label:2*KK.count>KK.total?iK("Most deaths"):iK("Many deaths"),parts:[null!==AK&&void 0!==AK?AK:`
+           `:null,vw=nn(ww.count,ww.total),Ow=yn(ww.death,xw);return dw?{label:2*ww.count>ww.total?xw("Most deaths"):xw("Many deaths"),parts:[null!==ow&&void 0!==ow?ow:`
```

#### 1353. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15306` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15306) · [Before (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15306)

```diff
-             XK
+             vw
```

#### 1354. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15309` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15309) · [Before (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15309)

```diff
-             iK("in 100")
+             xw("in 100")
```

#### 1355. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15313` → after: `L15313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15313) · [Before (L15313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15313)

```diff
-             iK("happen near")
+             xw("happen near")
```

#### 1356. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15316` → after: `L15316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15316) · [Before (L15316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15316)

```diff
-             uu(KK.square)
+             Nn(ww.square)
```

#### 1357. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15319) · [Before (L15319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15319)

```diff
-             aK
+             Kw
```

#### 1358. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15323` → after: `L15323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15323) · [Before (L15323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15323)

```diff
-             iK("Death hotspot")
+             xw("Death hotspot")
```

#### 1359. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15326` → after: `L15326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15326) · [Before (L15326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15326)

```diff
-             aK
+             Kw
```

#### 1360. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15328` → after: `L15328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15328) · [Before (L15328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15328)

```diff
-           `,parts:[null!==AK&&void 0!==AK?AK:`
+           `,parts:[null!==ow&&void 0!==ow?ow:`
```

#### 1361. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15330` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15330) · [Before (L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15330)

```diff
-             XK
+             vw
```

#### 1362. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15333` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15333) · [Before (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15333)

```diff
-             iK("of every 100")
+             xw("of every 100")
```

#### 1363. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15337` → after: `L15337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15337) · [Before (L15337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15337)

```diff
-             aK
+             Kw
```

#### 1364. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15340` → after: `L15340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15340) · [Before (L15340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15340)

```diff
-             iK("in the past week happened at")
+             xw("in the past week happened at")
```

#### 1365. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15343` → after: `L15343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15343) · [Before (L15343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15343)

```diff
-             Pu(KK.square)
+             In(ww.square)
```

#### 1366. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15347` → after: `L15347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15347) · [Before (L15347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15347)

```diff
-             iK("in")
+             xw("in")
```

#### 1367. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15350` → after: `L15350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15350) · [Before (L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15350)

```diff
-             KK.category
+             ww.category
```

#### 1368. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15354` → after: `L15354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15354) · [Before (L15354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15354)

```diff
-             iK("near")
+             xw("near")
```

#### 1369. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15357` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15357) · [Before (L15357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15357)

```diff
-             uu(KK.square)
+             Nn(ww.square)
```

#### 1370. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15360` → after: `L15360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15360) · [Before (L15360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15360)

```diff
-             pK
+             sw
```

#### 1371. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15362` → after: `L15362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15362) · [Before (L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15362)

```diff
-             aK
+             Kw
```

#### 1372. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15365` → after: `L15365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15365) · [Before (L15365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15365)

```diff
-             iK("in 100 minutes of play")
+             xw("in 100 minutes of play")
```

#### 1373. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15369` → after: `L15369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15369) · [Before (L15369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15369)

```diff
-             Pu(wK, !1)
+             In(dw, !1)
```

#### 1374. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15371` → after: `L15371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15371) · [Before (L15371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15371)

```diff
-               Ru(pK, 1)
+               nn(sw, 1)
```

#### 1375. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15374` → after: `L15374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15374) · [Before (L15374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15374)

```diff
-               iK("of 100")
+               xw("of 100")
```

#### 1376. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15377` → after: `L15377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15377) · [Before (L15377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15377)

```diff
-             iK("Busiest place")
+             xw("Busiest place")
```

#### 1377. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15380` → after: `L15380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15380) · [Before (L15380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15380)

```diff
-             pK
+             sw
```

#### 1378. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15384` → after: `L15384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15384) · [Before (L15384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15384)

```diff
-             Pu(KK.square)
+             In(ww.square)
```

#### 1379. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15386` → after: `L15386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15386) · [Before (L15386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15386)

```diff
-             iK("with")
+             xw("with")
```

#### 1380. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15389` → after: `L15389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15389) · [Before (L15389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15389)

```diff
-             aK
+             Kw
```

#### 1381. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15392` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15392) · [Before (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15392)

```diff
-             iK("of every 100 minutes played")
+             xw("of every 100 minutes played")
```

#### 1382. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15395` → after: `L15395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15395) · [Before (L15395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15395)

```diff
-             0 === AK.length ? "" : `; ${iK("next busiest")}: ${AK.join(", ")}`
+             0 === ow.length ? "" : `; ${xw("next busiest")}: ${ow.join(", ")}`
```

#### 1383. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15399` → after: `L15399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15399) · [Before (L15399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15399)

```diff
-             pK
+             sw
```

#### 1384. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15401` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15401) · [Before (L15401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15401)

```diff
-             (0, mA.i)(aK)
+             (0, Xo.j)(Kw)
```

#### 1385. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15404` → after: `L15404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15404) · [Before (L15404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15404)

```diff
-             0 === wK ? ` ${iK("players")}` : ""
+             0 === dw ? ` ${xw("players")}` : ""
```

#### 1386. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15408` → after: `L15408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15408) · [Before (L15408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15408)

```diff
-             iK("Players per")
+             xw("Players per")
```

#### 1387. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15411` → after: `L15411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15411) · [Before (L15411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15411)

```diff
-             KK.eventType
+             ww.eventType
```

#### 1388. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15414` → after: `L15414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15414) · [Before (L15414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15414)

```diff
-             iK("event")
+             xw("event")
```

#### 1389. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15418` → after: `L15418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15418) · [Before (L15418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15418)

```diff
-             iK("Players at each")
+             xw("Players at each")
```

#### 1390. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15421` → after: `L15421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15421) · [Before (L15421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15421)

```diff
-             KK.eventType
+             ww.eventType
```

#### 1391. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15424` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15424) · [Before (L15424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15424)

```diff
-             cu(AK.from, AK.to)
+             Vn(ow.from, ow.to)
```

#### 1392. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15427` → after: `L15427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15427) · [Before (L15427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15427)

```diff
-             AK.isOrLater ? ` ${iK("or later")}` : ""
+             ow.isOrLater ? ` ${xw("or later")}` : ""
```

#### 1393. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15430` → after: `L15430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15430) · [Before (L15430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15430)

```diff
-             iK("loses the most")
+             xw("loses the most")
```

#### 1394. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15432` → after: `L15432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15432) · [Before (L15432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15432)

```diff
-             (0, mA.i)(AK.fromPlayers)
+             (0, Xo.j)(ow.fromPlayers)
```

#### 1395. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15435` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15435) · [Before (L15435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15435)

```diff
-             (0, mA.i)(AK.reached)
+             (0, Xo.j)(ow.reached)
```

#### 1396. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15438` → after: `L15438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15438) · [Before (L15438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15438)

```diff
-             iK("players")
+             xw("players")
```

#### 1397. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15442` → after: `L15442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15442) · [Before (L15442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15442)

```diff
-             aK
+             Kw
```

#### 1398. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15444` → after: `L15444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15444) · [Before (L15444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15444)

```diff
-             wK.join(", ")
+             dw.join(", ")
```

#### 1399. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15447` → after: `L15447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15447) · [Before (L15447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15447)

```diff
-             KK.hasMore ? ", \u2026" : ""
+             ww.hasMore ? ", \u2026" : ""
```

#### 1400. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15450) · [Before (L15450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15450)

```diff
-             XK
+             vw
```

#### 1401. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15454` → after: `L15454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15454) · [Before (L15454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15454)

```diff
-             aK
+             Kw
```

#### 1402. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15457` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15457) · [Before (L15457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15457)

```diff
-             iK("This line, first inside")
+             xw("This line, first inside")
```

#### 1403. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15460` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15460) · [Before (L15460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15460)

```diff
-             iK("would log it")
+             xw("would log it")
```

#### 1404. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15463` → after: `L15463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15463) · [Before (L15463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15463)

```diff
-             iK("between minute")
+             xw("between minute")
```

#### 1405. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15466` → after: `L15466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15466) · [Before (L15466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15466)

```diff
-             KK.minute - 1
+             ww.minute - 1
```

#### 1406. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15469` → after: `L15469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15469) · [Before (L15469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15469)

```diff
-             iK("and")
+             xw("and")
```

#### 1407. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15472` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15472) · [Before (L15472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15472)

```diff
-             KK.minute
+             ww.minute
```

#### 1408. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15476` → after: `L15476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15476) · [Before (L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15476)

```diff
-             iK("Minute")
+             xw("Minute")
```

#### 1409. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15479` → after: `L15479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15479) · [Before (L15479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15479)

```diff
-             KK.minute
+             ww.minute
```

#### 1410. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15483` → after: `L15483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15483) · [Before (L15483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15483)

```diff
-             KK.ended
+             ww.ended
```

#### 1411. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15486` → after: `L15486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15486) · [Before (L15486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15486)

```diff
-             iK("in 100 plays end")
+             xw("in 100 plays end")
```

#### 1412. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15489` → after: `L15489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15489) · [Before (L15489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15489)

```diff
-             pK
+             sw
```

#### 1413. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15491` → after: `L15491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15491) · [Before (L15491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15491)

```diff
-             iK("most games")
+             xw("most games")
```

#### 1414. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15493` → after: `L15493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15493) · [Before (L15493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15493)

```diff
-             KK.typicalEnded
+             ww.typicalEnded
```

#### 1415. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15496` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15496) · [Before (L15496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15496)

```diff
-             KK.ended
+             ww.ended
```

#### 1416. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15499) · [Before (L15499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15499)

```diff
-             iK("of every 100 sessions end")
+             xw("of every 100 sessions end")
```

#### 1417. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15502` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15502) · [Before (L15502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15502)

```diff
-             pK
+             sw
```

#### 1418. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15505` → after: `L15505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15505) · [Before (L15505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15505)

```diff
-             iK("in a typical Bloxd game")
+             xw("in a typical Bloxd game")
```

#### 1419. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15507` → after: `L15507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15507) · [Before (L15507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15507)

```diff
-             KK.typicalEnded
+             ww.typicalEnded
```

#### 1420. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15510` → after: `L15510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15510) · [Before (L15510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15510)

```diff
-             iK("do")
+             xw("do")
```

#### 1421. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15514` → after: `L15514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15514) · [Before (L15514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15514)

```diff
-             iK("Only")
+             xw("Only")
```

#### 1422. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15517` → after: `L15517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15517) · [Before (L15517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15517)

```diff
-             (0, mA.i)(KK.fewPlayers)
+             (0, Xo.j)(ww.fewPlayers)
```

#### 1423. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15520` → after: `L15520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15520) · [Before (L15520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15520)

```diff
-             iK("players this week, so this is a hint.")
+             xw("players this week, so this is a hint.")
```

#### 1424. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15524` → after: `L15524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15524) · [Before (L15524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15524)

```diff
-             iK("Only")
+             xw("Only")
```

#### 1425. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15527` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15527) · [Before (L15527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15527)

```diff
-             (0, mA.i)(KK.fewPlayers)
+             (0, Xo.j)(ww.fewPlayers)
```

#### 1426. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15530` → after: `L15530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15530) · [Before (L15530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15530)

```diff
-             iK("players this week, so this is a hint:")
+             xw("players this week, so this is a hint:")
```

#### 1427. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15534` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15534) · [Before (L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15534)

```diff
-             XK
+             vw
```

#### 1428. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15537` → after: `L15537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15537) · [Before (L15537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15537)

```diff
-             aK
+             Kw
```

#### 1429. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15539` → after: `L15539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15539) · [Before (L15539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15539)

```diff
-           `,...AK]:[XK,...pK.parts]}}function Lu(KK,wK){var iK,pK;const aK=null!==(iK=null===(pK=KK.stats)||void 0===pK?void 0:pK.rankingWindow.uniquePlayers)&&void 0!==iK?iK:0;return KK.heatmaps.flatMap((iK=>iK.events.flatMap((pK=>{if(!(0,dW.n)(pK.eventType)||null!==(0,qr.i)(pK. … [truncated]
+           `,...ow]:[vw,...sw.parts]}}function Jn(ww,dw){var xw,sw;const Kw=null!==(xw=null===(sw=ww.stats)||void 0===sw?void 0:sw.rankingWindow.uniquePlayers)&&void 0!==xw?xw:0;return ww.heatmaps.flatMap((xw=>xw.events.flatMap((sw=>{if(!(0,rC.l)(sw.eventType)||null!==(0,EW.k)(sw. … [truncated]
```

#### 1430. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15541` → after: `L15541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15541) · [Before (L15541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15541)

```diff
-             pK.eventType
+             sw.eventType
```

#### 1431. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15543` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15543) · [Before (L15543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15543)

```diff
-             pK.eventValue
+             sw.eventValue
```

#### 1432. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15545` → after: `L15545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15545) · [Before (L15545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15545)

```diff
-           `,selection:Xu(iK,pK),score:(VK.count/XK-mP)*aK}]}))))}function Hu(KK){var wK,iK;if((null!==(wK=null===(iK=KK.stats)||void 0===iK?void 0:iK.rankingWindow.uniquePlayers)&&void 0!==wK?wK:0)<fP)return[];const pK=Au(KK,Hs(KK),fP),aK=Vu(KK,fP);return[...null===pK?[]:[pK],... … [truncated]
+           `,selection:Sn(xw,sw),score:(Ow.count/vw-FM)*Kw}]}))))}function pn(ww){var dw,xw;if((null!==(dw=null===(xw=ww.stats)||void 0===xw?void 0:xw.rankingWindow.uniquePlayers)&&void 0!==dw?dw:0)<uM)return[];const sw=Wn(ww,pm(ww),uM),Kw=Cn(ww,uM);return[...null===sw?[]:[sw],... … [truncated]
```

#### 1433. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15547` → after: `L15547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15547) · [Before (L15547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15547)

```diff
-             wK[iK - 1]
+             dw[xw - 1]
```

#### 1434. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15550` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15550) · [Before (L15550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15550)

```diff
-             KK
+             ww
```

#### 1435. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15552` → after: `L15552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15552) · [Before (L15552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15552)

```diff
-           `])).some((KK=>bu.test(KK)))&&!wK.some((KK=>Cu.test(KK)))}((0,gr.l)(KK.to))&&KK.players>=Nu&&KK.players>=KK.fromPlayers*hu));if(1!==aK.length)return null;const[AK]=aK;return{step:wK.from,fromPlayers:AK.fromPlayers,event:(0,gr.l)(AK.to),players:AK.players}}function Mu(KK … [truncated]
+           `])).some((ww=>an.test(ww)))&&!dw.some((ww=>An.test(ww)))}((0,fW.i)(ww.to))&&ww.players>=Un&&ww.players>=ww.fromPlayers*Tn));if(1!==Kw.length)return null;const[ow]=Kw;return{step:dw.from,fromPlayers:ow.fromPlayers,event:(0,fW.i)(ow.to),players:ow.players}}function qn(ww … [truncated]
```

#### 1436. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15554-L15555` → after: `L15554-L15555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15554-L15555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15554-L15555) · [Before (L15554-L15555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15554-L15555)

```diff
-             XK.params[aK]
-           })`;return mU(AK,XK.callback,XK.params[wK],iK,VK,pK)}}function Tu(KK){return wK=>{const iK=kU(wK,[]);return null!==iK&&KK.test(iK.code)?iK:null}}const Gu=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),Eu=new Set(["e … [truncated]
+             vw.params[Kw]
+           })`;return XH(ow,vw.callback,vw.params[dw],xw,Ow,sw)}}function Ln(ww){return dw=>{const xw=wb(dw,[]);return null!==xw&&ww.test(xw.code)?xw:null}}const gn=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),wV=new Set(["e … [truncated]
```

#### 1437. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15557` → after: `L15557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15557) · [Before (L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15557)

```diff
-             wK("and")
+             dw("and")
```

#### 1438. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15559` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15559) · [Before (L15559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15559)

```diff
-           `:", "],{code:iK}]))}const AY=3;const XY=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,VY=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,rY=3,QY=.15,WY=5,UY=.1,vY=3,sY=3,jY=2;function tY( … [truncated]
+           `:", "],{code:xw}]))}const CV=3;const HV=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,bV=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,mV=3,DV=.15,YV=5,tV=.1,cV=3,MV=3,nV=2;function VV( … [truncated]
```

#### 1439. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15561` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15561) · [Before (L15561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15561)

```diff
-             KK
+             ww
```

#### 1440. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15564` → after: `L15564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15564) · [Before (L15564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15564)

```diff
-             wK
+             dw
```

#### 1441. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15566` → after: `L15566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15566) · [Before (L15566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15566)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function PY(KK,wK){return KK.filter((KK=>KK.fromPlayers>=Math.max(WY,wK*UY)&&1-KK.reached/KK.fromPlayers>QY)).sort(((KK,wK)=>KK.reached/KK.fromPlayers-wK.reached/wK.fromPlayers||wK.fromPlayers-wK.reached-(KK.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function PV(ww,dw){return ww.filter((ww=>ww.fromPlayers>=Math.max(YV,dw*tV)&&1-ww.reached/ww.fromPlayers>DV)).sort(((ww,dw)=>ww.reached/ww.fromPlayers-dw.reached/dw.fromPlayers||dw.fromPlayers-dw.reached-(ww.fro … [truncated]
```

#### 1442. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15568` → after: `L15568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15568) · [Before (L15568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15568)

```diff
-             rK.from.split(" / ").slice(0, -1).join(" / ")
+             Ww.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1443. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15570` → after: `L15570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15570) · [Before (L15570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15570)

```diff
-             KK.type
+             ww.type
```

#### 1444. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15572` → after: `L15572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15572) · [Before (L15572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15572)

```diff
-           `,pK=null!==(XK=AK.get(iK))&&void 0!==XK?XK:{steps:[],firstPlayers:0,lastFrom:rK.from,lastNumber:-1/0};pK.steps.push({from:RY(rK.from),to:RY(rK.to),fromPlayers:rK.fromPlayers,reached:rK.players,isEnd:!1}),pK.firstPlayers=Math.max(pK.firstPlayers,rK.fromPlayers),wK.to>pK … [truncated]
+           `,sw=null!==(vw=ow.get(xw))&&void 0!==vw?vw:{steps:[],firstPlayers:0,lastFrom:Ww.from,lastNumber:-1/0};sw.steps.push({from:IV(Ww.from),to:IV(Ww.to),fromPlayers:Ww.fromPlayers,reached:Ww.players,isEnd:!1}),sw.firstPlayers=Math.max(sw.firstPlayers,Ww.fromPlayers),dw.to>sw … [truncated]
```

#### 1445. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15574` → after: `L15574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15574) · [Before (L15574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15574)

```diff
-             wK.type
+             dw.type
```

#### 1446. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15577` → after: `L15577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15577) · [Before (L15577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15577)

```diff
-             wK.value
+             dw.value
```

#### 1447. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15579-L15580` → after: `L15579-L15580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15579-L15580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15579-L15580) · [Before (L15579-L15580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15579-L15580)

```diff
-           `)})),iK=void 0===KK?rK.steps:[...rK.steps,{from:RY(KK.from),to:RY(KK.to),fromPlayers:KK.fromPlayers,reached:KK.players,isEnd:!0}];iK.length>=rY&&rK.firstPlayers>=wK&&(null===VK||rK.firstPlayers>VK.firstPlayers)&&(VK={steps:iK,firstPlayers:rK.firstPlayers})}return VK}(K … [truncated]
-             wK.toLocaleString("en-US")
+           `)})),xw=void 0===ww?Ww.steps:[...Ww.steps,{from:IV(ww.from),to:IV(ww.to),fromPlayers:ww.fromPlayers,reached:ww.players,isEnd:!0}];xw.length>=mV&&Ww.firstPlayers>=dw&&(null===Ow||Ww.firstPlayers>Ow.firstPlayers)&&(Ow={steps:xw,firstPlayers:Ww.firstPlayers})}return Ow}(w … [truncated]
+             dw.toLocaleString("en-US")
```

#### 1448. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15582` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15582) · [Before (L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15582)

```diff
-             wK
+             dw
```

#### 1449. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15585` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15585) · [Before (L15585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15585)

```diff
-             iK(KK.fromPlayers)
+             xw(ww.fromPlayers)
```

#### 1450. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15588-L15589` → after: `L15588-L15589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15588-L15589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15588-L15589) · [Before (L15588-L15589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15588-L15589)

```diff
-             iK(KK.reached)
-           }( ? ![\\d] | [, .]\\ d)`);return(0,TA.e)(wK,pK,(0,TA.l)("\\d,.")).length>0}(KK,iK))).slice(0,"young"===pK?0:aj(pK)?jY:sY)}function hY(KK,wK,iK,pK){const aK=aj(iK),AK=wK[0]===KK.steps[0],XK=pK(AK?"Hardest steps":"Next hardest steps"),VK="week"===KK.since?pK("past week") … [truncated]
+             xw(ww.reached)
+           }( ? ![\\d] | [, .]\\ d)`);return(0,Bo.h)(dw,sw,(0,Bo.n)("\\d,.")).length>0}(ww,xw))).slice(0,"young"===sw?0:vD(sw)?nV:MV)}function iV(ww,dw,xw,sw){const Kw=vD(xw),ow=dw[0]===ww.steps[0],vw=sw(ow?"Hardest steps":"Next hardest steps"),Ow="week"===ww.since?sw("past week") … [truncated]
```

#### 1451. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15591` → after: `L15591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15591) · [Before (L15591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15591)

```diff
-             XK
+             vw
```

#### 1452. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15593` → after: `L15593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15593) · [Before (L15593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15593)

```diff
-             VK
+             Ow
```

#### 1453. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15596` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15596) · [Before (L15596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15596)

```diff
-             pK("get to")
+             sw("get to")
```

#### 1454. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15599` → after: `L15599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15599) · [Before (L15599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15599)

```diff
-             wK.to
+             dw.to
```

#### 1455. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15603` → after: `L15603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15603) · [Before (L15603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15603)

```diff
-             KK.isFew ? `${(0,mA.i)(AK)} ${pK("of the")} ${(0,mA.i)(wK.fromPlayers)}` : `${XK=AK,VK=wK.fromPlayers,String(XK>0?Math.max(1,Math.round(XK/VK*100)):0)} ${pK("in 100")}`
+             ww.isFew ? `${(0,Xo.j)(ow)} ${sw("of the")} ${(0,Xo.j)(dw.fromPlayers)}` : `${vw=ow,Ow=dw.fromPlayers,String(vw>0?Math.max(1,Math.round(vw/Ow*100)):0)} ${sw("in 100")}`
```

#### 1456. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15606` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15606) · [Before (L15606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15606)

```diff
-             pK("players who get to")
+             sw("players who get to")
```

#### 1457. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15609` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15609) · [Before (L15609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15609)

```diff
-             wK.from
+             dw.from
```

#### 1458. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15612` → after: `L15612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15612) · [Before (L15612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15612)

```diff
-             pK("don't")
+             sw("don't")
```

#### 1459. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15615` → after: `L15615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15615) · [Before (L15615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15615)

```diff
-             aK
+             Kw
```

#### 1460. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15617` → after: `L15617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15617) · [Before (L15617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15617)

```diff
-           `,rK]}}var XK,VK;const QK=KK.isFew?(0,mA.i)(AK):`
+           `,Ww]}}var vw,Ow;const Sw=ww.isFew?(0,Xo.j)(ow):`
```

#### 1461. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15619` → after: `L15619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15619) · [Before (L15619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15619)

```diff
-             Math.round(AK / wK.fromPlayers * 100)
+             Math.round(ow / dw.fromPlayers * 100)
```

#### 1462. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15622` → after: `L15622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15622) · [Before (L15622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15622)

```diff
-             (0, mA.i)(wK.fromPlayers)
+             (0, Xo.j)(dw.fromPlayers)
```

#### 1463. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15625` → after: `L15625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15625) · [Before (L15625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15625)

```diff
-             (0, mA.i)(wK.reached)
+             (0, Xo.j)(dw.reached)
```

#### 1464. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15628` → after: `L15628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15628) · [Before (L15628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15628)

```diff
-             pK("players")
+             sw("players")
```

#### 1465. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15630` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15630) · [Before (L15630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15630)

```diff
-               QK
+               Sw
```

#### 1466. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15633-L15634` → after: `L15633-L15634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15633-L15634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15633-L15634) · [Before (L15633-L15634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15633-L15634)

```diff
-               pK("get no further")
-             }) `,rK]}}))}}const NY=10,bY=.25,CY=.9,DY=20,JY=.15,MY=5,OY=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,dY=3,fY=3,eY=2,oY=5,FY=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
+               sw("get no further")
+             }) `,Ww]}}))}}const aV=10,AV=.25,jV=.9,hV=20,qV=.15,uV=5,rV=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,lV=3,kV=3,QV=2,RV=5,zV=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
```

#### 1467. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15636` → after: `L15636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15636) · [Before (L15636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15636)

```diff
-             KK.eventType
+             ww.eventType
```

#### 1468. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15639` → after: `L15639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15639) · [Before (L15639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15639)

```diff
-             iK
+             xw
```

#### 1469. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15641` → after: `L15641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15641) · [Before (L15641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15641)

```diff
-           `))})))return null;const wK=Object.fromEntries(KK.values.map((KK=>{let{value:wK,players:iK}=KK;return[wK,iK]}))),iK=jv({[KK.gameCategory]:{[KK.eventType]:wK}},MY)[0];if(void 0===iK)return null;const pK=iK.steps.filter((KK=>KK.from.players>=MY&&1-KK.share>JY)).sort(((KK, … [truncated]
+           `))})))return null;const dw=Object.fromEntries(ww.values.map((ww=>{let{value:dw,players:xw}=ww;return[dw,xw]}))),xw=Mb({[ww.gameCategory]:{[ww.eventType]:dw}},uV)[0];if(void 0===xw)return null;const sw=xw.steps.filter((ww=>ww.from.players>=uV&&1-ww.share>qV)).sort(((ww, … [truncated]
```

#### 1470. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15643` → after: `L15643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15643) · [Before (L15643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15643)

```diff
-             tK
+             Yw
```

#### 1471. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15645` → after: `L15645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15645) · [Before (L15645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15645)

```diff
-             RK
+             tw
```

#### 1472. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15647` → after: `L15647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15647) · [Before (L15647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15647)

```diff
-           `);var tK,RK;const cK="numbers"===WK.kind?"eventValues":"spot"===WK.kind?"heatmap":"playersPerEvent";return[{name:jK,eventType:wK.eventType,players:VK,names:yY(wK.eventType,wK.values.map((KK=>{let{value:wK}=KK;return wK}))),valueKeys:wK.values.flatMap((KK=>{let{value:wK … [truncated]
+           `);var Yw,tw;const Mw="numbers"===Cw.kind?"eventValues":"spot"===Cw.kind?"heatmap":"playersPerEvent";return[{name:Dw,eventType:dw.eventType,players:Ow,names:FV(dw.eventType,dw.values.map((ww=>{let{value:dw}=ww;return dw}))),valueKeys:dw.values.flatMap((ww=>{let{value:dw … [truncated]
```

#### 1473. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15649` → after: `L15649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15649) · [Before (L15649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15649)

```diff
-             (0, mA.C)(wK)
+             (0, Xo.E)(dw)
```

#### 1474. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15651` → after: `L15651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15651) · [Before (L15651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15651)

```diff
-           `;return KK.names.some((KK=>{const wK=(0,mA.C)(KK);return""!==wK&&(iK.includes(`
+           `;return ww.names.some((ww=>{const dw=(0,Xo.E)(ww);return""!==dw&&(xw.includes(`
```

#### 1475. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15653` → after: `L15653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15653) · [Before (L15653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15653)

```diff
-             wK
+             dw
```

#### 1476. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15657` → after: `L15657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15657) · [Before (L15657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15657)

```diff
-             wK
+             dw
```

#### 1477. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15661` → after: `L15661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15661) · [Before (L15661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15661)

```diff
-             wK
+             dw
```

#### 1478. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15663` → after: `L15663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15663) · [Before (L15663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15663)

```diff
-           es `))}))}function TY(KK,wK){const iK=KK.valueKeys.length<=wK.valueKeys.length?KK:wK,pK=new Set(iK===KK?wK.valueKeys:KK.valueKeys),aK=iK.valueKeys.filter((KK=>pK.has(KK))).length;return aK>0&&2*aK>=iK.valueKeys.length}function GY(KK,wK,iK){const pK="young"===wK,aK={stat … [truncated]
+           es `))}))}function LV(ww,dw){const xw=ww.valueKeys.length<=dw.valueKeys.length?ww:dw,sw=new Set(xw===ww?dw.valueKeys:ww.valueKeys),Kw=xw.valueKeys.filter((ww=>sw.has(ww))).length;return Kw>0&&2*Kw>=xw.valueKeys.length}function gV(ww,dw,xw){const sw="young"===dw,Kw={stat … [truncated]
```

#### 1479. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15665` → after: `L15665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15665) · [Before (L15665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15665)

```diff
-             EY(KK, pK, AK, iK)
+             wI(ww, sw, ow, xw)
```

#### 1480. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15669` → after: `L15669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15669) · [Before (L15669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15669)

```diff
-             (0, mA.i)(aK.players)
+             (0, Xo.j)(Kw.players)
```

#### 1481. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15672` → after: `L15672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15672) · [Before (L15672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15672)

```diff
-             pK("players so far")
+             sw("players so far")
```

#### 1482. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15676` → after: `L15676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15676) · [Before (L15676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15676)

```diff
-             (0, mA.i)(aK.players)
+             (0, Xo.j)(Kw.players)
```

#### 1483. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15679` → after: `L15679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15679) · [Before (L15679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15679)

```diff
-             pK("players sent it")
+             sw("players sent it")
```

#### 1484. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15682` → after: `L15682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15682) · [Before (L15682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15682)

```diff
-             iK
+             xw
```

#### 1485. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15686` → after: `L15686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15686) · [Before (L15686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15686)

```diff
-             aK
+             Kw
```

#### 1486. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15688` → after: `L15688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15688) · [Before (L15688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15688)

```diff
-             (0, mA.i)(AK)
+             (0, Xo.j)(ow)
```

#### 1487. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15691` → after: `L15691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15691) · [Before (L15691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15691)

```diff
-             0 === iK || wK ? ` ${pK("players")}` : ""
+             0 === xw || dw ? ` ${sw("players")}` : ""
```

#### 1488. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15695` → after: `L15695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15695) · [Before (L15695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15695)

```diff
-             KK.join(", ")
+             ww.join(", ")
```

#### 1489. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15698` → after: `L15698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15698) · [Before (L15698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15698)

```diff
-             aK.hasMore ? ", \u2026" : ""
+             Kw.hasMore ? ", \u2026" : ""
```

#### 1490. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15702` → after: `L15702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15702) · [Before (L15702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15702)

```diff
-             AK
+             ow
```

#### 1491. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15704` → after: `L15704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15704) · [Before (L15704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15704)

```diff
-             iK
+             xw
```

#### 1492. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15707` → after: `L15707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15707) · [Before (L15707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15707)

```diff
-             AK
+             ow
```

#### 1493. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15709` → after: `L15709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15709) · [Before (L15709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15709)

```diff
-               iK
+               xw
```

#### 1494. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15712` → after: `L15712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15712) · [Before (L15712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15712)

```diff
-               aK.isFirstAndLast ? "" : `, ${pK("most first")}`
+               Kw.isFirstAndLast ? "" : `, ${sw("most first")}`
```

#### 1495. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15715` → after: `L15715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15715) · [Before (L15715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15715)

```diff
-             aK.to
+             Kw.to
```

#### 1496. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15718` → after: `L15718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15718) · [Before (L15718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15718)

```diff
-             pK("or later")
+             sw("or later")
```

#### 1497. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15722` → after: `L15722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15722) · [Before (L15722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15722)

```diff
-             (0, mA.i)(aK.fromPlayers)
+             (0, Xo.j)(Kw.fromPlayers)
```

#### 1498. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15725` → after: `L15725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15725) · [Before (L15725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15725)

```diff
-             pK("players got to")
+             sw("players got to")
```

#### 1499. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15728` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15728) · [Before (L15728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15728)

```diff
-             aK.from
+             Kw.from
```

#### 1500. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15730` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15730) · [Before (L15730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15730)

```diff
-             pK("only")
+             sw("only")
```

#### 1501. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15733` → after: `L15733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15733) · [Before (L15733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15733)

```diff
-             (0, mA.i)(aK.reached)
+             (0, Xo.j)(Kw.reached)
```

#### 1502. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15736` → after: `L15736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15736) · [Before (L15736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15736)

```diff
-             pK("got to")
+             sw("got to")
```

#### 1503. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15739` → after: `L15739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15739) · [Before (L15739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15739)

```diff
-             KK
+             ww
```

#### 1504. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15741` → after: `L15741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15741) · [Before (L15741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15741)

```diff
-             iK
+             xw
```

#### 1505. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15744` → after: `L15744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15744) · [Before (L15744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15744)

```diff
-             aK.from
+             Kw.from
```

#### 1506. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15747` → after: `L15747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15747) · [Before (L15747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15747)

```diff
-             KK
+             ww
```

#### 1507. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15750` → after: `L15750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15750) · [Before (L15750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15750)

```diff
-             pK("loses the most")
+             sw("loses the most")
```

#### 1508. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15752` → after: `L15752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15752) · [Before (L15752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15752)

```diff
-             (0, mA.i)(aK.fromPlayers)
+             (0, Xo.j)(Kw.fromPlayers)
```

#### 1509. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15755` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15755) · [Before (L15755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15755)

```diff
-             (0, mA.i)(aK.reached)
+             (0, Xo.j)(Kw.reached)
```

#### 1510. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15758` → after: `L15758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15758) · [Before (L15758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15758)

```diff
-             pK("players")
+             sw("players")
```

#### 1511. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15760` → after: `L15760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15760) · [Before (L15760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15760)

```diff
-             iK
+             xw
```

#### 1512. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15762` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15762) · [Before (L15762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15762)

```diff
-             pK("few players")
+             sw("few players")
```

#### 1513. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15766` → after: `L15766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15766) · [Before (L15766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15766)

```diff
-             pK("the usual number is about")
+             sw("the usual number is about")
```

#### 1514. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15769` → after: `L15769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15769) · [Before (L15769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15769)

```diff
-             aA(aK.median)
+             Oo(Kw.median)
```

#### 1515. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15771` → after: `L15771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15771) · [Before (L15771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15771)

```diff
-             pK("this week")
+             sw("this week")
```

#### 1516. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15774` → after: `L15774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15774) · [Before (L15774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15774)

```diff
-             pK("the middle number this week is")
+             sw("the middle number this week is")
```

#### 1517. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15777` → after: `L15777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15777) · [Before (L15777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15777)

```diff
-             aA(aK.median)
+             Oo(Kw.median)
```

#### 1518. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15779` → after: `L15779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15779) · [Before (L15779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15779)

```diff
-             pK("and half are between")
+             sw("and half are between")
```

#### 1519. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15782` → after: `L15782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15782) · [Before (L15782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15782)

```diff
-             aA(aK.p25)
+             Oo(Kw.p25)
```

#### 1520. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15785` → after: `L15785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15785) · [Before (L15785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15785)

```diff
-             pK("and")
+             sw("and")
```

#### 1521. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15788` → after: `L15788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15788) · [Before (L15788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15788)

```diff
-             aA(aK.p75)
+             Oo(Kw.p75)
```

#### 1522. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15790` → after: `L15790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15790) · [Before (L15790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15790)

```diff
-               (0, mA.i)(aK.players)
+               (0, Xo.j)(Kw.players)
```

#### 1523. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15793` → after: `L15793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15793) · [Before (L15793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15793)

```diff
-               pK("players")
+               sw("players")
```

#### 1524. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15796` → after: `L15796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15796) · [Before (L15796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15796)

```diff
-               KK
+               ww
```

#### 1525. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15799` → after: `L15799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15799) · [Before (L15799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15799)

```diff
-             2 * aK.count > aK.total ? pK("most happen near") : pK("lots happen near")
+             2 * Kw.count > Kw.total ? sw("most happen near") : sw("lots happen near")
```

#### 1526. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15802` → after: `L15802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15802) · [Before (L15802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15802)

```diff
-             aK.x + KK
+             Kw.x + ww
```

#### 1527. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15804` → after: `L15804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15804) · [Before (L15804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15804)

```diff
-             aK.z + KK
+             Kw.z + ww
```

#### 1528. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15806` → after: `L15806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15806) · [Before (L15806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15806)

```diff
-             pK("this week")
+             sw("this week")
```

#### 1529. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15809-L15812` → after: `L15809-L15812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15809-L15812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15809-L15812) · [Before (L15809-L15812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15809-L15812)

```diff
-             function(KK, wK) {
-               const iK = wK > 0 ? Math.round(KK / wK * 100) : 0;
-               return String(KK > 0 ? Math.max(1, iK) : 0)
-             }(aK.count, aK.total)
+             function(ww, dw) {
+               const xw = dw > 0 ? Math.round(ww / dw * 100) : 0;
+               return String(ww > 0 ? Math.max(1, xw) : 0)
+             }(Kw.count, Kw.total)
```

#### 1530. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15815` → after: `L15815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15815) · [Before (L15815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15815)

```diff
-             pK("of every 100 in the past week happened at")
+             sw("of every 100 in the past week happened at")
```

#### 1531. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15818` → after: `L15818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15818) · [Before (L15818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15818)

```diff
-             aK.x
+             Kw.x
```

#### 1532. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15821` → after: `L15821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15821) · [Before (L15821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15821)

```diff
-             pK("to")
+             sw("to")
```

#### 1533. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15824` → after: `L15824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15824) · [Before (L15824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15824)

```diff
-             aK.x + KK
+             Kw.x + ww
```

#### 1534. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15826` → after: `L15826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15826) · [Before (L15826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15826)

```diff
-             aK.z
+             Kw.z
```

#### 1535. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15829` → after: `L15829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15829) · [Before (L15829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15829)

```diff
-             pK("to")
+             sw("to")
```

#### 1536. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15832` → after: `L15832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15832) · [Before (L15832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15832)

```diff
-             aK.z + KK
+             Kw.z + ww
```

#### 1537. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15834-L15836` → after: `L15834-L15836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15834-L15836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15834-L15836) · [Before (L15834-L15836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15834-L15836)

```diff
-           `}}}iK(10394);const kY=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,lY=/(\d+(?:\.\d+)?)\s?%/g,nY=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|don't|di … [truncated]
-             ",Wq=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${Qq}`,"
-             g "),Uq=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|win … [truncated]
+           `}}}xw(10218);const dI=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,xI=/(\d+(?:\.\d+)?)\s?%/g,sI=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|don't|di … [truncated]
+             ",YI=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${DI}`,"
+             g "),tI=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|win … [truncated]
```

#### 1538. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15852` → after: `L15852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15852) · [Before (L15852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15852)

```diff
-             `]$/g,"")})),...(null!==(wK=KK.calls)&&void 0!==wK?wK:[]).flatMap((KK=>{let{strings:wK}=KK;return wK})),...(null!==(iK=KK.messages)&&void 0!==iK?iK:[]).map((KK=>{let{text:wK}=KK;return wK})),...KK.playerText,...KK.events.flatMap((KK=>{let{eventType:wK,values:iK}=KK;re … [truncated]
+             `]$/g,"")})),...(null!==(dw=ww.calls)&&void 0!==dw?dw:[]).flatMap((ww=>{let{strings:dw}=ww;return dw})),...(null!==(xw=ww.messages)&&void 0!==xw?xw:[]).map((ww=>{let{text:dw}=ww;return dw})),...ww.playerText,...ww.events.flatMap((ww=>{let{eventType:dw,values:xw}=ww;re … [truncated]
```

#### 1539. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15857` → after: `L15857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15857) · [Before (L15857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15857)

```diff
-             }( ? ![\\w$])`).test(KK)||(0,TA.e)(KK,new RegExp(`
+             }( ? ![\\w$])`).test(ww)||(0,Bo.h)(ww,new RegExp(`
```

#### 1540. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15861` → after: `L15861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15861) · [Before (L15861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15861)

```diff
-             s *= ( ? ![ => ])`),TA.m).length>0||IU(KK,wK)||new RegExp(`( ? : ^ | [{
+             s *= ( ? ![ => ])`),Bo.r).length>0||JH(ww,dw)||new RegExp(`( ? : ^ | [{
```

#### 1541. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15867` → after: `L15867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15867) · [Before (L15867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15867)

```diff
-                 `,"m").test(KK)}const Iq=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,Lq=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
+                 `,"m").test(ww)}const pI=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,TI=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
```

#### 1542. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15882` → after: `L15882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15882) · [Before (L15882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15882)

```diff
-                           return !wK && !iK && !(0, qr.j)(KK)
+                           return !dw && !xw && !(0, EW.l)(ww)
```

#### 1543. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15884` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15884) · [Before (L15884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15884)

```diff
-                       const pK = [...wK.playerText, ...(null !== (iK = wK.messages) && void 0 !== iK ? iK : []).map((KK => {
+                       const sw = [...dw.playerText, ...(null !== (xw = dw.messages) && void 0 !== xw ? xw : []).map((ww => {
```

#### 1544. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15893-L15894` → after: `L15893-L15894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15893-L15894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15893-L15894) · [Before (L15893-L15894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15893-L15894)

```diff
-                         const KK = null !== (AK = null !== (XK = null !== (VK = rK[1]) && void 0 !== VK ? VK : rK[2]) && void 0 !== XK ? XK : rK[3]) && void 0 !== AK ? AK : rK[4];
-                         for (const [wK] of(0, TA.e)(KK, Iq, (0, TA.l)("\\w/:."))) {
+                         const ww = null !== (ow = null !== (vw = null !== (Ow = Ww[1]) && void 0 !== Ow ? Ow : Ww[2]) && void 0 !== vw ? vw : Ww[3]) && void 0 !== ow ? ow : Ww[4];
+                         for (const [dw] of(0, Bo.h)(ww, pI, (0, Bo.n)("\\w/:."))) {
```

#### 1545. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15903` → after: `L15903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15903) · [Before (L15903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15903)

```diff
-                       return `(?:${KK.split("|").map((KK=>`[${KK[0].toUpperCase()}${KK[0]}]${KK.slice(1)}`)).join("|")})`
+                       return `(?:${ww.split("|").map((ww=>`[${ww[0].toUpperCase()}${ww[0]}]${ww.slice(1)}`)).join("|")})`
```

#### 1546. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15908` → after: `L15908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15908) · [Before (L15908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15908)

```diff
-                       Jq = `${Dq}(?:\\s+(?:${Dq}|\\d{1,3}))*`,
+                       qI = `${hI}(?:\\s+(?:${hI}|\\d{1,3}))*`,
```

#### 1547. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15913-L15915` → after: `L15913-L15915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15913-L15915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15913-L15915) · [Before (L15913-L15915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15913-L15915)

```diff
-                       eq = new RegExp(`\\b${bq}\\s+${Cq}the\\s+((?:(?:${fq})\\s+){1,3}(?:[a-z]+\\s+)?(?:${Mq}))\\b`, "gi"),
-                       oq = new RegExp(`\\b${bq}\\s+${Cq}(?:(the|a|an)\\s+)?(${Jq}(?:\\s+(?:${Mq}))?)(?![\\w'\u2019-])`, "g"),
-                       Fq = new RegExp(`\\b${Nq("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${Jq}(?:\\s+(?:${Mq}))?|(?:(?:${fq}) … [truncated]
+                       QI = new RegExp(`\\b${AI}\\s+${jI}the\\s+((?:(?:${kI})\\s+){1,3}(?:[a-z]+\\s+)?(?:${uI}))\\b`, "gi"),
+                       RI = new RegExp(`\\b${AI}\\s+${jI}(?:(the|a|an)\\s+)?(${qI}(?:\\s+(?:${uI}))?)(?![\\w'\u2019-])`, "g"),
+                       zI = new RegExp(`\\b${aI("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${qI}(?:\\s+(?:${uI}))?|(?:(?:${kI}) … [truncated]
```

#### 1548. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15927` → after: `L15927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15927) · [Before (L15927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15927)

```diff
-                       return (null !== (wK = null === (iK = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(KK)) || void 0 === iK ? void 0 : iK[1]) && void 0 !== wK ? wK : "").trim()
+                       return (null !== (dw = null === (xw = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(ww)) || void 0 === xw ? void 0 : xw[1]) && void 0 !== dw ? dw : "").trim()
```

#### 1549. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15931` → after: `L15931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15931) · [Before (L15931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15931)

```diff
-                       return KK.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((KK => "" !== KK)).map((KK => KK.length > 4 && KK.endsWith("ies") ? `${KK.slice(0,-3)}y` : KK.length > 3 && /[^s]s$/.test(KK) ? KK.slice(0, -1) : KK))
+                       return ww.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((ww => "" !== ww)).map((ww => ww.length > 4 && ww.endsWith("ies") ? `${ww.slice(0,-3)}y` : ww.length > 3 && /[^s]s$/.test(ww) ? ww.slice(0, -1) : ww))
```

#### 1550. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15935-L15936` → after: `L15935-L15936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15935-L15936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15935-L15936) · [Before (L15935-L15936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15935-L15936)

```diff
-                       const iK = wK.map((KK => KK.length > 2 && /[^aeiou]y$/.test(KK) ? `${(0,mA.h)(KK.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(KK) ? `${(0,mA.h)(KK.slice(0,-1))}(?:e?s|e)?` : `${(0,mA.h)(KK)}(?:e?s)?`)).join("[\\s_-]*");
-                       return (0, TA.e)(KK, new RegExp(`${iK}(?![a-z\\d])`), (0, TA.l)("a-z\\d")).length > 0
+                       const xw = dw.map((ww => ww.length > 2 && /[^aeiou]y$/.test(ww) ? `${(0,Xo.h)(ww.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(ww) ? `${(0,Xo.h)(ww.slice(0,-1))}(?:e?s|e)?` : `${(0,Xo.h)(ww)}(?:e?s)?`)).join("[\\s_-]*");
+                       return (0, Bo.h)(ww, new RegExp(`${xw}(?![a-z\\d])`), (0, Bo.n)("a-z\\d")).length > 0
```

#### 1551. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15945` → after: `L15945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15945) · [Before (L15945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15945)

```diff
-                         AK = new RegExp(`^(?:${Mq})$`).test(aK) && iK.length > 1 ? iK.slice(0, -1) : iK,
+                         ow = new RegExp(`^(?:${uI})$`).test(Kw) && xw.length > 1 ? xw.slice(0, -1) : xw,
```

#### 1552. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15969` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15969) · [Before (L15969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15969)

```diff
-                       if ((null !== (iK = KK.match(/[A-Za-z][\w'-]*/g)) && void 0 !== iK ? iK : []).length >= 3 && ! function(KK) {
+                       if ((null !== (xw = ww.match(/[A-Za-z][\w'-]*/g)) && void 0 !== xw ? xw : []).length >= 3 && ! function(ww) {
```

#### 1553. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15971` → after: `L15971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15971) · [Before (L15971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15971)

```diff
-                           const iK = null !== (wK = KK.replace(Sq, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== wK ? wK : [],
+                           const xw = null !== (dw = ww.replace(XI, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== dw ? dw : [],
```

#### 1554. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15978` → after: `L15978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15978) · [Before (L15978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15978)

```diff
-                           if ((!/^[A-Z]/.test(XK[0]) || mq.test(KK.slice(0, XK.index))) && Bq(wK)) aK(wK, XK.index + XK[0].length - wK.length, null !== (AK = XK[1]) && void 0 !== AK ? AK : null)
+                           if ((!/^[A-Z]/.test(vw[0]) || BI.test(ww.slice(0, vw.index))) && KN(dw)) Kw(dw, vw.index + vw[0].length - dw.length, null !== (ow = vw[1]) && void 0 !== ow ? ow : null)
```

#### 1555. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15985` → after: `L15985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15985) · [Before (L15985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15985)

```diff
-                       const iK = null !== (wK = kq(KK).pop()) && void 0 !== wK ? wK : "";
+                       const xw = null !== (dw = dN(ww).pop()) && void 0 !== dw ? dw : "";
```

#### 1556. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15994` → after: `L15994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15994) · [Before (L15994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L15994)

```diff
-                           iK.push(null !== (pK = null !== (aK = wK[1]) && void 0 !== aK ? aK : wK[2]) && void 0 !== pK ? pK : wK[3])
+                           xw.push(null !== (sw = null !== (Kw = dw[1]) && void 0 !== Kw ? Kw : dw[2]) && void 0 !== sw ? sw : dw[3])
```

#### 1557. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16000` → after: `L16000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16000) · [Before (L16000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16000)

```diff
-                         iK.push(null !== (AK = XK[1]) && void 0 !== AK ? AK : XK[2])
+                         xw.push(null !== (ow = vw[1]) && void 0 !== ow ? ow : vw[2])
```

#### 1558. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16032` → after: `L16032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16032) · [Before (L16032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16032)

```diff
-                       const iK = null !== (wK = kq(KK).pop()) && void 0 !== wK ? wK : "";
+                       const xw = null !== (dw = dN(ww).pop()) && void 0 !== dw ? dw : "";
```

#### 1559. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16048-L16049` → after: `L16048-L16049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16048-L16049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16048-L16049) · [Before (L16048-L16049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16048-L16049)

```diff
-                         vK = null === (pK = null === WK ? null !== (aK = null === UK || void 0 === UK ? void 0 : UK[2]) && void 0 !== aK ? aK : null === UK || void 0 === UK ? void 0 : UK[3] : null !== (AK = null !== (XK = WK[1]) && void 0 !== XK ? XK : WK[2]) && void 0 !== AK ? A … [truncated]
-                         sK = (null !== (VK = null !== (rK = null === WK || void 0 === WK ? void 0 : WK[4]) && void 0 !== rK ? rK : null === UK || void 0 === UK ? void 0 : UK[1]) && void 0 !== VK ? VK : "").toLowerCase();
+                         bw = null === (sw = null === Cw ? null !== (Kw = null === Hw || void 0 === Hw ? void 0 : Hw[2]) && void 0 !== Kw ? Kw : null === Hw || void 0 === Hw ? void 0 : Hw[3] : null !== (ow = null !== (vw = Cw[1]) && void 0 !== vw ? vw : Cw[2]) && void 0 !== ow ? o … [truncated]
+                         mw = (null !== (Ow = null !== (Ww = null === Cw || void 0 === Cw ? void 0 : Cw[4]) && void 0 !== Ww ? Ww : null === Hw || void 0 === Hw ? void 0 : Hw[1]) && void 0 !== Ow ? Ow : "").toLowerCase();
```

#### 1560. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16055` → after: `L16055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16055) · [Before (L16055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16055)

```diff
-                         return [...wK.names.filter((KK => (0, TA.e)(wK.gameText, new RegExp(`${(0,mA.h)(KK.toLowerCase())}(?![\\w$])`), (0, TA.l)("\\w$")).length > 0)), ...(null !== (tK = null === iK || void 0 === iK ? void 0 : iK.events) && void 0 !== tK ? tK : []).flatMap((KK = … [truncated]
+                         return [...dw.names.filter((ww => (0, Bo.h)(dw.gameText, new RegExp(`${(0,Xo.h)(ww.toLowerCase())}(?![\\w$])`), (0, Bo.n)("\\w$")).length > 0)), ...(null !== (Yw = null === xw || void 0 === xw ? void 0 : xw.events) && void 0 !== Yw ? Yw : []).flatMap((ww = … [truncated]
```

#### 1561. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16060` → after: `L16060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16060) · [Before (L16060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16060)

```diff
-                         })), ...(null !== (RK = null === iK || void 0 === iK ? void 0 : iK.calls) && void 0 !== RK ? RK : []).flatMap((KK => {
+                         })), ...(null !== (tw = null === xw || void 0 === xw ? void 0 : xw.calls) && void 0 !== tw ? tw : []).flatMap((ww => {
```

#### 1562. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16074` → after: `L16074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16074) · [Before (L16074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16074)

```diff
-                       return [...wK.texts, ...(null !== (QK = null === iK || void 0 === iK ? void 0 : iK.messages) && void 0 !== QK ? QK : []).map((KK => {
+                       return [...dw.texts, ...(null !== (Sw = null === xw || void 0 === xw ? void 0 : xw.messages) && void 0 !== Sw ? Sw : []).map((ww => {
```

#### 1563. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16079` → after: `L16079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16079) · [Before (L16079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16079)

```diff
-                       }))].some((KK => ` ${rg(KK)} `.includes(` ${jK} `))) ? {
+                       }))].some((ww => ` ${mN(ww)} `.includes(` ${Dw} `))) ? {
```

#### 1564. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16092` → after: `L16092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16092) · [Before (L16092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16092)

```diff
-                       for (const [, pK] of(0, TA.e)(WU(KK), sg, TA.m)) wK.has(pK) || VU.includes(pK) || iK.includes(pK) || iK.push(pK);
+                       for (const [, sw] of(0, Bo.h)(DH(ww), MN, Bo.r)) dw.has(sw) || HH.includes(sw) || xw.includes(sw) || xw.push(sw);
```

#### 1565. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16108` → after: `L16108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16108) · [Before (L16108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16108)

```diff
-                       if (void 0 === pK || 0 === pK.length || !tg.test(`${null!==KK&&void 0!==KK?KK:""}\n${null!==iK&&void 0!==iK?iK:""}`)) return null;
+                       if (void 0 === sw || 0 === sw.length || !VN.test(`${null!==ww&&void 0!==ww?ww:""}\n${null!==xw&&void 0!==xw?xw:""}`)) return null;
```

#### 1566. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16115` → after: `L16115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16115) · [Before (L16115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16115)

```diff
-                           return null !== (wK = cg[KK.toLowerCase()]) && void 0 !== wK ? wK : Number(KK)
+                           return null !== (dw = NN[ww.toLowerCase()]) && void 0 !== dw ? dw : Number(ww)
```

#### 1567. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16124` → after: `L16124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16124) · [Before (L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16124)

```diff
-                       const AK = pK.reduce(((KK, wK) => wK.timeMs < KK.timeMs ? wK : KK));
+                       const ow = sw.reduce(((ww, dw) => dw.timeMs < ww.timeMs ? dw : ww));
```

#### 1568. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16193` → after: `L16193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16193) · [Before (L16193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16193)

```diff
-                       return (0, TA.e)(KK, new RegExp(`${(0,mA.g)(wK)}(?![\\w$])`, "g"), TA.m).flatMap((iK => /(?:^|[{,\n])\s*$/.test(KK.slice(0, iK.index)) && /^\s*:/.test(KK.slice(iK.index + wK.length)) ? [] : [iK.index]))
+                       return (0, Bo.h)(ww, new RegExp(`${(0,Xo.e)(dw)}(?![\\w$])`, "g"), Bo.r).flatMap((xw => /(?:^|[{,\n])\s*$/.test(ww.slice(0, xw.index)) && /^\s*:/.test(ww.slice(xw.index + dw.length)) ? [] : [xw.index]))
```

#### 1569. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16251` → after: `L16251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16251) · [Before (L16251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16251)

```diff
-                       const aK = null === (pK = new RegExp(`\\b${KK}\\s*\\(([^()]*)\\)`).exec(wK)) || void 0 === pK ? void 0 : pK[1],
+                       const Kw = null === (sw = new RegExp(`\\b${ww}\\s*\\(([^()]*)\\)`).exec(dw)) || void 0 === sw ? void 0 : sw[1],
```

#### 1570. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16256` → after: `L16256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16256) · [Before (L16256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16256)

```diff
-                       })) : Object.hasOwn(qr.t, KK) ? qr.t[KK] : void 0
+                       })) : Object.hasOwn(EW.q, ww) ? EW.q[ww] : void 0
```

#### 1571. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16265` → after: `L16265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16265) · [Before (L16265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16265)

```diff
-                         XK = new Map((null !== (iK = wK.functions) && void 0 !== iK ? iK : []).map((KK => [KK.name, KK]))),
+                         vw = new Map((null !== (xw = dw.functions) && void 0 !== xw ? xw : []).map((ww => [ww.name, ww]))),
```

#### 1572. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16276` → after: `L16276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16276) · [Before (L16276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16276)

```diff
-                         const iK = fU.c.test(KK.name) && (VK.includes("tick") || function(KK, wK) {
+                         const xw = lH.d.test(ww.name) && (Ow.includes("tick") || function(ww, dw) {
```

#### 1573. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16278` → after: `L16278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16278) · [Before (L16278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16278)

```diff
-                             return [...wK.events, ...null !== (iK = wK.messages) && void 0 !== iK ? iK : [], ...null !== (pK = wK.calls) && void 0 !== pK ? pK : []].some((wK => {
+                             return [...dw.events, ...null !== (xw = dw.messages) && void 0 !== xw ? xw : [], ...null !== (sw = dw.calls) && void 0 !== sw ? sw : []].some((dw => {
```

#### 1574. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16282` → after: `L16282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16282) · [Before (L16282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16282)

```diff
-                               return (0, fU.l)(iK).some((wK => "tick" === wK[0] && wK.slice(1).includes(KK)))
+                               return (0, lH.k)(xw).some((dw => "tick" === dw[0] && dw.slice(1).includes(ww)))
```

#### 1575. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16300` → after: `L16300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16300) · [Before (L16300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16300)

```diff
-                       const UK = null !== (pK = null === (aK = wK.callbacks.find((KK => KK.name === QK))) || void 0 === aK ? void 0 : aK.idNames) && void 0 !== pK ? pK : [];
+                       const Hw = null !== (sw = null === (Kw = dw.callbacks.find((ww => ww.name === Sw))) || void 0 === Kw ? void 0 : Kw.idNames) && void 0 !== sw ? sw : [];
```

#### 1576. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16337` → after: `L16337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16337) · [Before (L16337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16337)

```diff
-                         }) : pK || "tick" !== WK || !Mg(VK, rK) || 0 !== (null !== (XK = null === UK || void 0 === UK ? void 0 : UK.idNames) && void 0 !== XK ? XK : []).length || /getPlayerIds|\b(?:return|break|continue|function|setTimeout|setInterval)\b|=>/.test(VK) ? !pK && "ti … [truncated]
+                         }) : sw || "tick" !== Cw || !uN(Ow, Ww) || 0 !== (null !== (vw = null === Hw || void 0 === Hw ? void 0 : Hw.idNames) && void 0 !== vw ? vw : []).length || /getPlayerIds|\b(?:return|break|continue|function|setTimeout|setInterval)\b|=>/.test(Ow) ? !sw && "ti … [truncated]
```

#### 1577. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16339` → after: `L16339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16339) · [Before (L16339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16339)

```diff
-                           const XK = (null !== (pK = iK.functions) && void 0 !== pK ? pK : []).find((wK => {
+                           const vw = (null !== (sw = xw.functions) && void 0 !== sw ? sw : []).find((dw => {
```

#### 1578. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16345-L16346` → after: `L16345-L16346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16345-L16346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16345-L16346) · [Before (L16345-L16346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16345-L16346)

```diff
-                             VK = void 0 === XK && /\bplayer\b/.test(null !== (aK = qr.p.get(KK)) && void 0 !== aK ? aK : ""),
-                             rK = null !== (AK = null === XK || void 0 === XK ? void 0 : XK.params) && void 0 !== AK ? AK : og(KK, wK, iK);
+                             Ow = void 0 === vw && /\bplayer\b/.test(null !== (Kw = EW.p.get(ww)) && void 0 !== Kw ? Kw : ""),
+                             Ww = null !== (ow = null === vw || void 0 === vw ? void 0 : vw.params) && void 0 !== ow ? ow : RN(ww, dw, xw);
```

#### 1579. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16350` → after: `L16350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16350) · [Before (L16350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16350)

```diff
-                             pK = [...KK.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,mA.g)(wK)}\\s*,`, "g"))];
+                             sw = [...ww.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,Xo.e)(dw)}\\s*,`, "g"))];
```

#### 1580. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16355` → after: `L16355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16355) · [Before (L16355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16355)

```diff
-                           for (const AK of wK.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,mA.g)(iK)}\\s*,\\s*`, "g"))) pK += `${KK.slice(aK,AK.index)}api.broadcastMessage(`, aK = AK.index + AK[0].length;
+                           for (const ow of dw.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,Xo.e)(xw)}\\s*,\\s*`, "g"))) sw += `${ww.slice(Kw,ow.index)}api.broadcastMessage(`, Kw = ow.index + ow[0].length;
```

#### 1581. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16364-L16365` → after: `L16364-L16365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16364-L16365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16364-L16365) · [Before (L16364-L16365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16364-L16365)

```diff
-                           XK = null !== (pK = KK.loopName) && void 0 !== pK ? pK : 1 === aK.playerParams.length ? aK.playerParams[0] : null,
-                           VK = null !== XK && new RegExp(`\\bapi\\s*\\.\\s*(?:${qg})\\s*\\(\\s*${(0,mA.g)(XK)}\\s*[,)]`).test(AK);
+                           vw = null !== (sw = ww.loopName) && void 0 !== sw ? sw : 1 === Kw.playerParams.length ? Kw.playerParams[0] : null,
+                           Ow = null !== vw && new RegExp(`\\bapi\\s*\\.\\s*(?:${fN})\\s*\\(\\s*${(0,Xo.e)(vw)}\\s*[,)]`).test(ow);
```

#### 1582. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16373` → after: `L16373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16373) · [Before (L16373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16373)

```diff
-                             for (const AK of Dg(KK).matchAll(new RegExp(`!\\s*([A-Za-z_$][\\w$]*)\\s*\\[\\s*${(0,mA.g)(iK)}\\s*\\]`, "g"))) {
+                             for (const ow of hN(ww).matchAll(new RegExp(`!\\s*([A-Za-z_$][\\w$]*)\\s*\\[\\s*${(0,Xo.e)(xw)}\\s*\\]`, "g"))) {
```

#### 1583. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16375` → after: `L16375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16375) · [Before (L16375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16375)

```diff
-                                 iK = new RegExp(`(?:^|[^\\w$.])${(0,mA.g)(KK)}\\s*\\[[^\\]]*\\]\\s*=(?!=)`).test(wK);
+                                 xw = new RegExp(`(?:^|[^\\w$.])${(0,Xo.e)(ww)}\\s*\\[[^\\]]*\\]\\s*=(?!=)`).test(dw);
```

#### 1584. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16380` → after: `L16380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16380) · [Before (L16380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16380)

```diff
-                           return void(null !== wK && null !== rK && null !== rK.cond && (KK.code = [`if (${rK.cond}) {`, `${Yg}${wK}[${XK}] = true${QK}`, ...rK.body.map(xg), "}"].join("\n"), KK.flagNames = [wK]))
+                           return void(null !== dw && null !== Ww && null !== Ww.cond && (ww.code = [`if (${Ww.cond}) {`, `${EN}${dw}[${vw}] = true${Sw}`, ...Ww.body.map(GN), "}"].join("\n"), ww.flagNames = [dw]))
```

#### 1585. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16385-L16386` → after: `L16385-L16386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16385-L16386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16385-L16386) · [Before (L16385-L16386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16385-L16386)

```diff
-                               const aK = new Set(null !== (iK = wK.declaredNames) && void 0 !== iK ? iK : []);
-                               return null !== (pK = Ng.find((wK => !aK.has(wK) && 0 === Jg(KK, wK).length))) && void 0 !== pK ? pK : Ng[Ng.length - 1]
+                               const Kw = new Set(null !== (xw = dw.declaredNames) && void 0 !== xw ? xw : []);
+                               return null !== (sw = aN.find((dw => !Kw.has(dw) && 0 === qN(ww, dw).length))) && void 0 !== sw ? sw : aN[aN.length - 1]
```

#### 1586. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16388-L16390` → after: `L16388-L16390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16388-L16390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16388-L16390) · [Before (L16388-L16390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16388-L16390)

```diff
-                             pK = `!${wK}.has(${XK})`,
-                             VK = null === rK.cond ? pK : `${function(KK){return/\|\||\?(?!\.)/.test(Dg(KK))?`(${KK})`:KK}(rK.cond)} && ${pK}`;
-                           return KK.code = [`if (${VK}) {`, `${Yg}${wK}.add(${XK})${QK}`, ...rK.body.map(xg), "}"].join("\n"), void(KK.once = {
+                             sw = `!${dw}.has(${vw})`,
+                             Ow = null === Ww.cond ? sw : `${function(ww){return/\|\||\?(?!\.)/.test(hN(ww))?`(${ww})`:ww}(Ww.cond)} && ${sw}`;
+                           return ww.code = [`if (${Ow}) {`, `${EN}${dw}.add(${vw})${Sw}`, ...Ww.body.map(GN), "}"].join("\n"), void(ww.once = {
```

#### 1587. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16392` → after: `L16392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16392) · [Before (L16392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16392)

```diff
-                             line: `const ${wK} = new Set()`,
+                             line: `const ${dw} = new Set()`,
```

#### 1588. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16398` → after: `L16398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16398) · [Before (L16398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16398)

```diff
-                       }(aK, wK, iK), null !== aK.loopName && (aK.code = [`for (const ${aK.loopName} of api.getPlayerIds()) {`, ...fg(aK.code).map(xg), "}"].join("\n"))), aK
+                       }(Kw, dw, xw), null !== Kw.loopName && (Kw.code = [`for (const ${Kw.loopName} of api.getPlayerIds()) {`, ...kN(Kw.code).map(GN), "}"].join("\n"))), Kw
```

#### 1589. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16409-L16410` → after: `L16409-L16410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16409-L16410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16409-L16410) · [Before (L16409-L16410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16409-L16410)

```diff
-                       Gg = (KK, wK) => `(?<${KK}>${mg})\\s*\\[\\s*(?<${wK}>${mg})\\s*\\]`,
-                       Eg = new RegExp(`^\\s*api\\s*\\.\\s*(?<call>sendMessage|sendFlyingMiddleMessage)\\s*\\(\\s*(?<id>${mg})\\s*,\\s*(?<open>\\[\\s*)?(?<quote>["'])(?<text>(?:(?!\\k<quote>)[^\\\\\\n])*)\\k<quote>(?<close>\\s*\\])?(?<rest>\\s*,[^;\\n]*)?\\)\\s*(?<semi>;?)\\s*$`),
+                       gN = (ww, dw) => `(?<${ww}>${BN})\\s*\\[\\s*(?<${dw}>${BN})\\s*\\]`,
+                       wP = new RegExp(`^\\s*api\\s*\\.\\s*(?<call>sendMessage|sendFlyingMiddleMessage)\\s*\\(\\s*(?<id>${BN})\\s*,\\s*(?<open>\\[\\s*)?(?<quote>["'])(?<text>(?:(?!\\k<quote>)[^\\\\\\n])*)\\k<quote>(?<close>\\s*\\])?(?<rest>\\s*,[^;\\n]*)?\\)\\s*(?<semi>;?)\\s*$`),
```

#### 1590. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16414-L16415` → after: `L16414-L16415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16414-L16415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16414-L16415) · [Before (L16414-L16415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16414-L16415)

```diff
-                       Bg = new RegExp(`^\\s*(?:var|let|const)\\s+(${mg})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*-\\s*(${mg})\\s*;?\\s*$`),
-                       KI = new RegExp(`^\\s*(?:var|let|const)\\s+(${mg})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*;?\\s*$`),
+                       KP = new RegExp(`^\\s*(?:var|let|const)\\s+(${BN})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*-\\s*(${BN})\\s*;?\\s*$`),
+                       oP = new RegExp(`^\\s*(?:var|let|const)\\s+(${BN})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*;?\\s*$`),
```

#### 1591. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16428-L16430` → after: `L16428-L16430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16428-L16430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16428-L16430) · [Before (L16428-L16430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16428-L16430)

```diff
-                       AI = new RegExp(`^\\s*(?:if\\s*\\(\\s*!\\s*${Gg("checked","checkedId")}\\s*\\)\\s*)?${Gg("table","id")}\\s*=\\s*${Tg}\\s*(?:;|\\n)\\s*`),
-                       XI = new RegExp(`^(?<now>${Tg})\\s*-\\s*(?:${Gg("table","id")}|\\(\\s*${Gg("orTable","orId")}\\s*\\|\\|\\s*0\\s*\\))\\s*(?<op>>=?)\\s*(?<ms>\\d+)$`),
-                       VI = new RegExp(`^!\\s*${Gg("table","id")}$`),
+                       CP = new RegExp(`^\\s*(?:if\\s*\\(\\s*!\\s*${gN("checked","checkedId")}\\s*\\)\\s*)?${gN("table","id")}\\s*=\\s*${LN}\\s*(?:;|\\n)\\s*`),
+                       HP = new RegExp(`^(?<now>${LN})\\s*-\\s*(?:${gN("table","id")}|\\(\\s*${gN("orTable","orId")}\\s*\\|\\|\\s*0\\s*\\))\\s*(?<op>>=?)\\s*(?<ms>\\d+)$`),
+                       bP = new RegExp(`^!\\s*${gN("table","id")}$`),
```

#### 1592. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16436` → after: `L16436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16436) · [Before (L16436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16436)

```diff
-                       return new Set([...KK.matchAll(fU.g)].map((KK => {
+                       return new Set([...ww.matchAll(lH.f)].map((ww => {
```

#### 1593. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16445` → after: `L16445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16445) · [Before (L16445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16445)

```diff
-                       return null !== (pK = KK.find((KK => !aK.has(KK) && 0 === (0, TA.e)(wK, new RegExp(`${KK}(?![\\w$])`), TA.m).length))) && void 0 !== pK ? pK : null
+                       return null !== (sw = ww.find((ww => !Kw.has(ww) && 0 === (0, Bo.h)(dw, new RegExp(`${ww}(?![\\w$])`), Bo.r).length))) && void 0 !== sw ? sw : null
```

#### 1594. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16455` → after: `L16455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16455) · [Before (L16455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16455)

```diff
-                         for (const XK of [...KK.callbacks, ...null !== (pK = KK.functions) && void 0 !== pK ? pK : []]) {
+                         for (const vw of [...ww.callbacks, ...null !== (sw = ww.functions) && void 0 !== sw ? sw : []]) {
```

#### 1595. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16457` → after: `L16457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16457) · [Before (L16457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16457)

```diff
-                           for (const KK of null !== (aK = null === (AK = XK.body) || void 0 === AK ? void 0 : AK.next) && void 0 !== aK ? aK : []) {
+                           for (const ww of null !== (Kw = null === (ow = vw.body) || void 0 === ow ? void 0 : ow.next) && void 0 !== Kw ? Kw : []) {
```

#### 1596. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16473-L16474` → after: `L16473-L16474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16473-L16474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16473-L16474) · [Before (L16473-L16474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16473-L16474)

```diff
-                       for (const [AK, XK] of iK)(0, TA.e)(KK, new RegExp(`${AK}(?![\\w$])`), TA.m).length > 0 && aK.push(XK);
-                       for (const AK of (0, TA.e)(KK, new RegExp(`(api|Date)\\.now\\(\\)\\s*-\\s*(${mg})(?![\\w$.[(])`, "g"), TA.m)) aK.push({
+                       for (const [ow, vw] of xw)(0, Bo.h)(ww, new RegExp(`${ow}(?![\\w$])`), Bo.r).length > 0 && Kw.push(vw);
+                       for (const ow of (0, Bo.h)(ww, new RegExp(`(api|Date)\\.now\\(\\)\\s*-\\s*(${BN})(?![\\w$.[(])`, "g"), Bo.r)) Kw.push({
```

#### 1597. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16479` → after: `L16479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16479) · [Before (L16479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16479)

```diff
-                         for (const wK of (0, TA.e)(KK, new RegExp(`${AK}\\s*-\\s*(${mg})(?![\\w$.[(])`, "g"), TA.m)) aK.push({
+                         for (const dw of (0, Bo.h)(ww, new RegExp(`${ow}\\s*-\\s*(${BN})(?![\\w$.[(])`, "g"), Bo.r)) Kw.push({
```

#### 1598. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16488` → after: `L16488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16488) · [Before (L16488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16488)

```diff
-                         return `${iK} ${wK}`
+                         return `${xw} ${dw}`
```

#### 1599. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16527` → after: `L16527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16527) · [Before (L16527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16527)

```diff
-                       } = PK[0], HK = WK.slice(0, tK.index), hK = ["" === HK ? null : `${QK}${HK}${QK}`, uK, `${QK}${WK.slice(tK.index+tK[1].length)}${QK}`].filter((KK => null !== KK)).join(" + ");
+                       } = nw[0], fw = Cw.slice(0, Yw.index), Jw = ["" === fw ? null : `${Sw}${fw}${Sw}`, Vw, `${Sw}${Cw.slice(Yw.index+Yw[1].length)}${Sw}`].filter((ww => null !== ww)).join(" + ");
```

#### 1600. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16529` → after: `L16529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16529) · [Before (L16529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16529)

```diff
-                         code: [`for (const ${VK} of api.getPlayerIds()) {`, `${zg}const ${uK} = Math.ceil((${gK} - (${LK}.now() - ${IK})) / ${RK})${sK}`, `${zg}if (${uK} > 0 && ${YK}[${VK}] !== ${uK}) {`, `${zg}${zg}${YK}[${VK}] = ${uK}${sK}`, `${zg}${zg}api.${XK}(${VK}, ${void 0 … [truncated]
+                         code: [`for (const ${Ow} of api.getPlayerIds()) {`, `${ZN}const ${Vw} = Math.ceil((${Pw} - (${Ew}.now() - ${yw})) / ${tw})${mw}`, `${ZN}if (${Vw} > 0 && ${Iw}[${Ow}] !== ${Vw}) {`, `${ZN}${ZN}${Iw}[${Ow}] = ${Vw}${mw}`, `${ZN}${ZN}api.${vw}(${Ow}, ${void 0 … [truncated]
```

#### 1601. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16544` → after: `L16544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16544) · [Before (L16544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16544)

```diff
-                       const rK = null === XK ? KK : KK.slice(XK[0].length),
+                       const Ww = null === vw ? ww : ww.slice(vw[0].length),
```

#### 1602. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16553-L16554` → after: `L16553-L16554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16553-L16554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16553-L16554) · [Before (L16553-L16554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16553-L16554)

```diff
-                             table: null !== (iK = aK.table) && void 0 !== iK ? iK : aK.orTable,
-                             id: null !== (pK = aK.id) && void 0 !== pK ? pK : aK.orId,
+                             table: null !== (xw = Kw.table) && void 0 !== xw ? xw : Kw.orTable,
+                             id: null !== (sw = Kw.id) && void 0 !== sw ? sw : Kw.orId,
```

#### 1603. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16585` → after: `L16585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16585) · [Before (L16585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16585)

```diff
-                         return "tick" === wK && (null !== iK && void 0 !== iK ? iK : []).includes(tK)
+                         return "tick" === dw && (null !== xw && void 0 !== xw ? xw : []).includes(Yw)
```

#### 1604. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16588` → after: `L16588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16588) · [Before (L16588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16588)

```diff
-                       const gK = null !== (pK = null === PK || void 0 === PK ? void 0 : PK.table) && void 0 !== pK ? pK : vI(aI, KK, iK);
+                       const Pw = null !== (sw = null === nw || void 0 === nw ? void 0 : nw.table) && void 0 !== sw ? sw : cP(SP, ww, xw);
```

#### 1605. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16590` → after: `L16590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16590) · [Before (L16590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16590)

```diff
-                       const IK = new RegExp(`^${gK.replace(/\$/g,"\\$")}\\s*\\[\\s*${tK.replace(/\$/g,"\\$")}\\s*\\]\\s*=\\s*true$`),
+                       const yw = new RegExp(`^${Pw.replace(/\$/g,"\\$")}\\s*\\[\\s*${Yw.replace(/\$/g,"\\$")}\\s*\\]\\s*=\\s*true$`),
```

#### 1606. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16602` → after: `L16602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16602) · [Before (L16602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16602)

```diff
-                         HK = new RegExp(`^api\\s*\\.\\s*\\w+\\s*\\(\\s*${tK.replace(/\$/g,"\\$")}\\s*[,)][\\s\\S]*\\)$`),
+                         fw = new RegExp(`^api\\s*\\.\\s*\\w+\\s*\\(\\s*${Yw.replace(/\$/g,"\\$")}\\s*[,)][\\s\\S]*\\)$`),
```

#### 1607. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16611-L16612` → after: `L16611-L16612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16611-L16612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16611-L16612) · [Before (L16611-L16612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16611-L16612)

```diff
-                               return (null !== wK && void 0 !== wK ? wK : []).flatMap((KK => null === KK ? [] : [KK]))
-                             })), ...[...iK.callbacks, ...null !== (pK = iK.functions) && void 0 !== pK ? pK : []].flatMap((KK => {
+                               return (null !== dw && void 0 !== dw ? dw : []).flatMap((ww => null === ww ? [] : [ww]))
+                             })), ...[...xw.callbacks, ...null !== (sw = xw.functions) && void 0 !== sw ? sw : []].flatMap((ww => {
```

#### 1608. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16617` → after: `L16617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16617) · [Before (L16617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16617)

```diff
-                               return null !== (wK = null === iK || void 0 === iK ? void 0 : iK.locals) && void 0 !== wK ? wK : []
+                               return null !== (dw = null === xw || void 0 === xw ? void 0 : xw.locals) && void 0 !== dw ? dw : []
```

#### 1609. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16625` → after: `L16625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16625) · [Before (L16625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16625)

```diff
-                           return (0, TA.e)(Dg(KK), /[A-Za-z_$][\w$]*(?![\w$])(?!\s*:)/g, TA.m).every((KK => {
+                           return (0, Bo.h)(hN(ww), /[A-Za-z_$][\w$]*(?![\w$])(?!\s*:)/g, Bo.r).every((ww => {
```

#### 1610. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16632` → after: `L16632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16632) · [Before (L16632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16632)

```diff
-                         code: [`for (const ${tK} of api.getPlayerIds()) {`, `${zg}if (${jK}[${tK}] === undefined) ${jK}[${tK}] = ${sK}${bK}`, `${zg}if (!${gK}[${tK}] && ${sK} - ${jK}[${tK}] ${RK} ${cK}) {`, `${zg}${zg}${gK}[${tK}] = true${bK}`, ...hK.map((KK => `${zg}${zg}${KK}${ … [truncated]
+                         code: [`for (const ${Yw} of api.getPlayerIds()) {`, `${ZN}if (${Dw}[${Yw}] === undefined) ${Dw}[${Yw}] = ${mw}${Tw}`, `${ZN}if (!${Pw}[${Yw}] && ${mw} - ${Dw}[${Yw}] ${tw} ${Mw}) {`, `${ZN}${ZN}${Pw}[${Yw}] = true${Tw}`, ...Jw.map((ww => `${ZN}${ZN}${ww}${ … [truncated]
```

#### 1611. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16640` → after: `L16640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16640) · [Before (L16640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16640)

```diff
-                       return null === KK || null === wK || null === iK || void 0 === iK || void 0 === iK.declaredNames || KK.length > mA.t || /\/\/|\/\*/.test(KK.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')) || !et(KK).isBalanced ? null : null !== (pK = jI(KK, wK, iK)) && void … [truncated]
+                       return null === ww || null === dw || null === xw || void 0 === xw || void 0 === xw.declaredNames || ww.length > Xo.t || /\/\/|\/\*/.test(ww.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')) || !uY(ww).isBalanced ? null : null !== (sw = nP(ww, dw, xw)) && void … [truncated]
```

#### 1612. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16704` → after: `L16704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16704) · [Before (L16704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16704)

```diff
-                           const pK = null === (iK = new RegExp(`\\b${wK}\\s*\\(([^()]*)\\)`).exec(KK.replace(/[`*]/g, ""))) || void 0 === iK ? void 0 : iK[1];
+                           const sw = null === (xw = new RegExp(`\\b${dw}\\s*\\(([^()]*)\\)`).exec(ww.replace(/[`*]/g, ""))) || void 0 === xw ? void 0 : xw[1];
```

#### 1613. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16711` → after: `L16711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16711) · [Before (L16711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16711)

```diff
-                         VK = [...new Set([...jU, ...AK.filter((KK => hI.attacker.test(KK) || hI.victim.test(KK))), ...Object.keys(HI), ...(null !== (pK = iK.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== pK ? pK : []).filter((KK => hI.attacker.test(KK) || hI.victim.test(KK)))])].filte … [truncated]
+                         Ow = [...new Set([...MH, ...ow.filter((ww => iP.attacker.test(ww) || iP.victim.test(ww))), ...Object.keys(UP), ...(null !== (sw = xw.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== sw ? sw : []).filter((ww => iP.attacker.test(ww) || iP.victim.test(ww)))])].filte … [truncated]
```

#### 1614. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16720` → after: `L16720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16720) · [Before (L16720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16720)

```diff
-                           return (0, TA.e)(KK, new RegExp(`${wK.replace(/\$/g,"\\$")}(?![\\w$])`, "g"), TA.m).every((iK => !/^\s*(?:\?\.|[.[])/.test(KK.slice(iK.index + wK.length))))
+                           return (0, Bo.h)(ww, new RegExp(`${dw.replace(/\$/g,"\\$")}(?![\\w$])`, "g"), Bo.r).every((xw => !/^\s*(?:\?\.|[.[])/.test(ww.slice(xw.index + dw.length))))
```

#### 1615. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16748` → after: `L16748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16748) · [Before (L16748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16748)

```diff
-                       if (null === KK || null === wK || null === iK || void 0 === iK || void 0 === iK.declaredNames || (0, qr.j)(iK) || KK.length > mA.t || bI.test(wK) || null !== sU(KK) || !et(KK).isBalanced) return null;
+                       if (null === ww || null === dw || null === xw || void 0 === xw || void 0 === xw.declaredNames || (0, EW.l)(xw) || ww.length > Xo.t || AP.test(dw) || null !== cH(ww) || !uY(ww).isBalanced) return null;
```

#### 1616. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16761` → after: `L16761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16761) · [Before (L16761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16761)

```diff
-                         })) || (null !== (pK = iK.functions) && void 0 !== pK ? pK : []).some((KK => {
+                         })) || (null !== (sw = xw.functions) && void 0 !== sw ? sw : []).some((ww => {
```

#### 1617. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16783` → after: `L16783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16783) · [Before (L16783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16783)

```diff
-                           return (null !== wK && void 0 !== wK ? wK : []).flatMap((KK => null === KK ? [] : [KK]))
+                           return (null !== dw && void 0 !== dw ? dw : []).flatMap((ww => null === ww ? [] : [ww]))
```

#### 1618. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16787` → after: `L16787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16787) · [Before (L16787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16787)

```diff
-                         vK = null === VK.loopName ? UK : [`${DI}for (const ${VK.loopName} of api.getPlayerIds()) {`, ...UK, `${DI}}`];
+                         bw = null === Ow.loopName ? Hw : [`${hP}for (const ${Ow.loopName} of api.getPlayerIds()) {`, ...Hw, `${hP}}`];
```

#### 1619. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16790` → after: `L16790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16790) · [Before (L16790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16790)

```diff
-                         code: [`${aK} = (${VK.params.join(", ")}) => {`, ...vK, "}"].join("\n"),
+                         code: [`${Kw} = (${Ow.params.join(", ")}) => {`, ...bw, "}"].join("\n"),
```

#### 1620. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16800` → after: `L16800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16800) · [Before (L16800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16800)

```diff
-                           return `step:${KK.from}>${KK.to}`;
+                           return `step:${ww.from}>${ww.to}`;
```

#### 1621. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16802` → after: `L16802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16802) · [Before (L16802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16802)

```diff
-                           return `deaths:${KK.category}:${null!==(wK=KK.death)&&void 0!==wK?wK:""}:${KK.square.x},${KK.square.z}`;
+                           return `deaths:${ww.category}:${null!==(dw=ww.death)&&void 0!==dw?dw:""}:${ww.square.x},${ww.square.z}`;
```

#### 1622. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16804` → after: `L16804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16804) · [Before (L16804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16804)

```diff
-                           return `place:${KK.category}:${KK.square.x},${KK.square.z}`;
+                           return `place:${ww.category}:${ww.square.x},${ww.square.z}`;
```

#### 1623. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16808` → after: `L16808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16808) · [Before (L16808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16808)

```diff
-                           return `ladder:${KK.eventType}`;
+                           return `ladder:${ww.eventType}`;
```

#### 1624. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16819-L16820` → after: `L16819-L16820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16819-L16820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16819-L16820) · [Before (L16819-L16820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16819-L16820)

```diff
-                           } = KK, pK = ` ${wK.toLowerCase().replace(/(\d)\.(?=\d)/g,"$1d").replace(/[^a-z0-9]+/g," ")} `;
-                           return [`minute ${iK}`, `${iK} minute`, `${iK} minutes`, `${iK} min`, ...1 === iK ? ["first minute"] : []].some((KK => pK.includes(` ${KK} `)))
+                           } = ww, sw = ` ${dw.toLowerCase().replace(/(\d)\.(?=\d)/g,"$1d").replace(/[^a-z0-9]+/g," ")} `;
+                           return [`minute ${xw}`, `${xw} minute`, `${xw} minutes`, `${xw} min`, ...1 === xw ? ["first minute"] : []].some((ww => sw.includes(` ${ww} `)))
```

#### 1625. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16837` → after: `L16837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16837) · [Before (L16837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16837)

```diff
-                     const eI = (0, mA.w)((() => Promise.all([iK.e(118).then((() => iK.t(8584, 17))), iK.e(117).then((() => iK.t(8579, 17)))]).then((KK => {
+                     const QP = (0, Xo.y)((() => Promise.all([xw.e(118).then((() => xw.t(8448, 17))), xw.e(117).then((() => xw.t(8444, 17)))]).then((ww => {
```

#### 1626. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16850` → after: `L16850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16850) · [Before (L16850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16850)

```diff
-                       oI = (0, mA.w)((() => iK.e(120).then((() => iK(8609))).then((KK => function(KK) {
+                       RP = (0, Xo.y)((() => xw.e(120).then((() => xw(8482))).then((ww => function(ww) {
```

#### 1627. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16884` → after: `L16884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16884) · [Before (L16884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16884)

```diff
-                       return /^-?\d+$/.test(iK) ? `${KK.slice(0,wK)} ${iK}` : /\d/.test(iK) ? iK : KK
+                       return /^-?\d+$/.test(xw) ? `${ww.slice(0,dw)} ${xw}` : /\d/.test(xw) ? xw : ww
```

#### 1628. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16900` → after: `L16900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16900) · [Before (L16900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16900)

```diff
-                       for (const AK of (0, TA.e)(KK, ZI, (0, TA.l)("\\w.,"))) {
+                       for (const ow of (0, Bo.h)(ww, eP, (0, Bo.n)("\\w.,"))) {
```

#### 1629. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16908` → after: `L16908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16908) · [Before (L16908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16908)

```diff
-                           if ((null !== (pK = null === iK || void 0 === iK ? void 0 : iK.shares.get(XK)) && void 0 !== pK ? pK : []).some((KK => {
+                           if ((null !== (sw = null === xw || void 0 === xw ? void 0 : xw.shares.get(vw)) && void 0 !== sw ? sw : []).some((ww => {
```

#### 1630. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16929` → after: `L16929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16929) · [Before (L16929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16929)

```diff
-                         return (0, TA.e)(iK, new RegExp(`${(0,mA.h)(wK.toLowerCase())}(?![\\w])`), (0, TA.l)("\\w")).length > 0 || void 0 !== aK && void 0 !== iL(KK, aK)
+                         return (0, Bo.h)(xw, new RegExp(`${(0,Xo.h)(dw.toLowerCase())}(?![\\w])`), (0, Bo.n)("\\w")).length > 0 || void 0 !== Kw && void 0 !== Oy(ww, Kw)
```

#### 1631. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16936` → after: `L16936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16936) · [Before (L16936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16936)

```diff
-                       for (const iK of KK.matchAll(new RegExp(`\\b([A-Za-z][\\w-]*)\\s+${wK}(?![\\w]|[.,]\\d)`, "g")))
+                       for (const xw of ww.matchAll(new RegExp(`\\b([A-Za-z][\\w-]*)\\s+${dw}(?![\\w]|[.,]\\d)`, "g")))
```

#### 1632. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16952` → after: `L16952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16952) · [Before (L16952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16952)

```diff
-                           return `don't reach ${wK}`;
+                           return `don't reach ${dw}`;
```

#### 1633. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16954` → after: `L16954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16954) · [Before (L16954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16954)

```diff
-                           return `doesn't reach ${wK}`;
+                           return `doesn't reach ${dw}`;
```

#### 1634. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16956` → after: `L16956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16956) · [Before (L16956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16956)

```diff
-                           return `didn't reach ${wK}`;
+                           return `didn't reach ${dw}`;
```

#### 1635. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16958` → after: `L16958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16958) · [Before (L16958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16958)

```diff
-                           return `not reaching ${wK}`
+                           return `not reaching ${dw}`
```

#### 1636. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16981` → after: `L16981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16981) · [Before (L16981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16981)

```diff
-                         if (void 0 !== wK && !/^(?:of|in|at|to|and|the|from|reach|reached|past)$/i.test(wK)) return `${wK} ${AK}`
+                         if (void 0 !== dw && !/^(?:of|in|at|to|and|the|from|reach|reached|past)$/i.test(dw)) return `${dw} ${ow}`
```

#### 1637. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16995` → after: `L16995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L16995) · [Before (L16995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L16995)

```diff
-                         return null !== KK && KK.events.length > 0 && !KK.events.some((KK => (0, dW.n)(KK.eventType)))
+                         return null !== ww && ww.events.length > 0 && !ww.events.some((ww => (0, rC.l)(ww.eventType)))
```

#### 1638. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17003` → after: `L17003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17003) · [Before (L17003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17003)

```diff
-                       const VK = KK.split("\n").map((KK => sr.test(KK) ? (XK = !XK, KK) : XK || /^\s*#/.test(KK) ? KK : function(KK, wK, iK, pK, aK) {
+                       const Ow = ww.split("\n").map((ww => cW.test(ww) ? (vw = !vw, ww) : vw || /^\s*#/.test(ww) ? ww : function(ww, dw, xw, sw, Kw) {
```

#### 1639. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17033` → after: `L17033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17033) · [Before (L17033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17033)

```diff
-                         markdown: 0 === AK.length ? KK : VK.join("\n"),
+                         markdown: 0 === ow.length ? ww : Ow.join("\n"),
```

#### 1640. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17103` → after: `L17103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17103) · [Before (L17103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17103)

```diff
-                         VK = [...wK.callbacks, ...null !== (pK = wK.functions) && void 0 !== pK ? pK : []].filter((KK => KK.name === XK)),
+                         Ow = [...dw.callbacks, ...null !== (sw = dw.functions) && void 0 !== sw ? sw : []].filter((ww => ww.name === vw)),
```

#### 1641. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17114` → after: `L17114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17114) · [Before (L17114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17114)

```diff
-                         if (void 0 !== (null !== (wK = iK[1]) && void 0 !== wK ? wK : iK[2])) return !0
+                         if (void 0 !== (null !== (dw = xw[1]) && void 0 !== dw ? dw : xw[2])) return !0
```

#### 1642. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17130` → after: `L17130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17130) · [Before (L17130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17130)

```diff
-                           rK = [...(null === iK ? VK : VK.filter((KK => KK.name.startsWith(`${iK}.`)))).map((KK => {
+                           Ww = [...(null === xw ? Ow : Ow.filter((ww => ww.name.startsWith(`${xw}.`)))).map((ww => {
```

#### 1643. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17135` → after: `L17135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17135) · [Before (L17135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17135)

```diff
-                           })), ...[...null !== (aK = pK.messages) && void 0 !== aK ? aK : [], ...null !== (AK = pK.calls) && void 0 !== AK ? AK : []].flatMap((KK => {
+                           })), ...[...null !== (Kw = sw.messages) && void 0 !== Kw ? Kw : [], ...null !== (ow = sw.calls) && void 0 !== ow ? ow : []].flatMap((ww => {
```

#### 1644. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17141` → after: `L17141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17141) · [Before (L17141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17141)

```diff
-                           QK = new Map(rK.map((KK => [`${KK.source}\n${KK.line}`, KK])));
+                           Sw = new Map(Ww.map((ww => [`${ww.source}\n${ww.line}`, ww])));
```

#### 1645. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17151` → after: `L17151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17151) · [Before (L17151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17151)

```diff
-                       }(KK, VK[1], null !== (rK = null === (QK = PL.exec(wK)) || void 0 === QK ? void 0 : QK[1]) && void 0 !== rK ? rK : null, iK);
+                       }(ww, Ow[1], null !== (Ww = null === (Sw = Py.exec(dw)) || void 0 === Sw ? void 0 : Sw[1]) && void 0 !== Ww ? Ww : null, xw);
```

#### 1646. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17157` → after: `L17157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17157) · [Before (L17157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17157)

```diff
-                       } = WK, sK = [...iK.callbacks, ...null !== (pK = iK.functions) && void 0 !== pK ? pK : []].find((KK => KK.name === UK)), jK = function(KK, wK, iK) {
+                       } = Cw, mw = [...xw.callbacks, ...null !== (sw = xw.functions) && void 0 !== sw ? sw : []].find((ww => ww.name === Hw)), Dw = function(ww, dw, xw) {
```

#### 1647. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17160` → after: `L17160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17160) · [Before (L17160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17160)

```diff
-                           AK = null !== aK && (null !== (pK = aK[1]) && void 0 !== pK ? pK : aK[2]) === wK ? aK[3] : KK;
+                           ow = null !== Kw && (null !== (sw = Kw[1]) && void 0 !== sw ? sw : Kw[2]) === dw ? Kw[3] : ww;
```

#### 1648. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17166` → after: `L17166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17166) · [Before (L17166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17166)

```diff
-                                 XK = null !== (wK = null !== (iK = null !== (pK = null !== (aK = null === AK || void 0 === AK ? void 0 : AK[1]) && void 0 !== aK ? aK : null === AK || void 0 === AK ? void 0 : AK[2]) && void 0 !== pK ? pK : null === AK || void 0 === AK ? void 0 : A … [truncated]
+                                 vw = null !== (dw = null !== (xw = null !== (sw = null !== (Kw = null === ow || void 0 === ow ? void 0 : ow[1]) && void 0 !== Kw ? Kw : null === ow || void 0 === ow ? void 0 : ow[2]) && void 0 !== sw ? sw : null === ow || void 0 === ow ? void 0 : o … [truncated]
```

#### 1649. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17168` → after: `L17168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17168) · [Before (L17168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17168)

```diff
-                               return VK.every((KK => /^[A-Za-z_$][\w$]*$/.test(KK))) ? VK : null
+                               return Ow.every((ww => /^[A-Za-z_$][\w$]*$/.test(ww))) ? Ow : null
```

#### 1650. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17175` → after: `L17175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17175) · [Before (L17175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17175)

```diff
-                       }(KK, UK, null === sK || void 0 === sK ? void 0 : sK.params), tK = new Set([...vK.next, ...[...null !== (aK = iK.messages) && void 0 !== aK ? aK : [], ...null !== (AK = iK.calls) && void 0 !== AK ? AK : []].flatMap((KK => {
+                       }(ww, Hw, null === mw || void 0 === mw ? void 0 : mw.params), Yw = new Set([...bw.next, ...[...null !== (Kw = xw.messages) && void 0 !== Kw ? Kw : [], ...null !== (ow = xw.calls) && void 0 !== ow ? ow : []].flatMap((ww => {
```

#### 1651. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17187` → after: `L17187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17187) · [Before (L17187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17187)

```diff
-                           return !!sL.has(KK) || [...wK.events, ...null !== (iK = wK.messages) && void 0 !== iK ? iK : [], ...null !== (pK = wK.calls) && void 0 !== pK ? pK : []].some((wK => {
+                           return !!My.has(ww) || [...dw.events, ...null !== (xw = dw.messages) && void 0 !== xw ? xw : [], ...null !== (sw = dw.calls) && void 0 !== sw ? sw : []].some((dw => {
```

#### 1652. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17191` → after: `L17191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17191) · [Before (L17191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17191)

```diff
-                             return (0, fU.l)(iK).some((wK => sL.has(wK[0]) && wK.slice(1).includes(KK)))
+                             return (0, lH.k)(xw).some((dw => My.has(dw[0]) && dw.slice(1).includes(ww)))
```

#### 1653. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17208-L17209` → after: `L17208-L17209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17208-L17209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17208-L17209) · [Before (L17208-L17209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17208-L17209)

```diff
-                       const pK = new RegExp(`["'\`]${(0,mA.h)(wK)}["'\`](?!\\s*[!=]=)`, "i"),
-                         aK = (0, TA.e)(KK, pK, (0, TA.i)(/(?:[!=]=\s*|\bcase\s+)$/i))[0];
+                       const sw = new RegExp(`["'\`]${(0,Xo.h)(dw)}["'\`](?!\\s*[!=]=)`, "i"),
+                         Kw = (0, Bo.h)(ww, sw, (0, Bo.j)(/(?:[!=]=\s*|\bcase\s+)$/i))[0];
```

#### 1654. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17211-L17213` → after: `L17211-L17213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17211-L17213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17211-L17213) · [Before (L17211-L17213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17211-L17213)

```diff
-                       const AK = `${KK.slice(0,aK.index)}${KK.slice(aK.index+aK[0].length)}`,
-                         XK = new RegExp(`${(0,mA.h)(iK)}(?![\\w$])`, "g");
-                       return NL.test((0, TA.r)(AK, XK, TA.m, (() => " ")))
+                       const ow = `${ww.slice(0,Kw.index)}${ww.slice(Kw.index+Kw[0].length)}`,
+                         vw = new RegExp(`${(0,Xo.h)(xw)}(?![\\w$])`, "g");
+                       return ay.test((0, Bo.B)(ow, vw, Bo.r, (() => " ")))
```

#### 1655. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17218` → after: `L17218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17218) · [Before (L17218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17218)

```diff
-                       const iK = `${(0,mA.h)(wK)}(?![\\w$])`,
+                       const xw = `${(0,Xo.h)(dw)}(?![\\w$])`,
```

#### 1656. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17220-L17223` → after: `L17220-L17223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17220-L17223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17220-L17223) · [Before (L17220-L17223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17220-L17223)

```diff
-                         aK = new RegExp(`(?:(?:^|[^\\w$.])(?:y|posY|playerY)\\b|\\.y\\b)\\s*<=?\\s*${iK}`),
-                         AK = new RegExp(`\\[\\s*1\\s*\\]\\s*<=?\\s*${iK}`),
-                         XK = new RegExp(`(?:^|[^\\w$.])${iK}\\s*>=?\\s*(?:(?:[\\w$.]*\\.)?(?!(?:args|argv|arguments|parts|words)\\[)[\\w$]*\\[\\s*1\\s*\\]|[\\w$.]*\\.y\\b|(?:y|posY|playerY)\\b)`);
-                       return aK.test(pK) || XK.test(pK) || (0, TA.e)(pK, AK, (0, TA.i)(DL)).length > 0
+                         Kw = new RegExp(`(?:(?:^|[^\\w$.])(?:y|posY|playerY)\\b|\\.y\\b)\\s*<=?\\s*${xw}`),
+                         ow = new RegExp(`\\[\\s*1\\s*\\]\\s*<=?\\s*${xw}`),
+                         vw = new RegExp(`(?:^|[^\\w$.])${xw}\\s*>=?\\s*(?:(?:[\\w$.]*\\.)?(?!(?:args|argv|arguments|parts|words)\\[)[\\w$]*\\[\\s*1\\s*\\]|[\\w$.]*\\.y\\b|(?:y|posY|playerY)\\b)`);
+                       return Kw.test(sw) || vw.test(sw) || (0, Bo.h)(sw, ow, (0, Bo.j)(hy)).length > 0
```

#### 1657. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17240` → after: `L17240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17240) · [Before (L17240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17240)

```diff
-                         XK.set(WK.name, (null !== (VK = XK.get(WK.name)) && void 0 !== VK ? VK : new Set).add(WK.value));
+                         vw.set(Cw.name, (null !== (Ow = vw.get(Cw.name)) && void 0 !== Ow ? Ow : new Set).add(Cw.value));
```

#### 1658. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17260` → after: `L17260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17260) · [Before (L17260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17260)

```diff
-                         }, ` is ${wK.value}) `],
+                         }, ` is ${dw.value}) `],
```

#### 1659. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17262` → after: `L17262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17262) · [Before (L17262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17262)

```diff
-                         XK = null === AK ? [`${pK.trimEnd()} (your `] : [`${pK.slice(0,AK.index)}; your `];
+                         vw = null === ow ? [`${sw.trimEnd()} (your `] : [`${sw.slice(0,ow.index)}; your `];
```

#### 1660. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17274-L17275` → after: `L17274-L17275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17274-L17275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17274-L17275) · [Before (L17274-L17275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17274-L17275)

```diff
-                         pK = "" === KK.category ? "" : ` in ${KK.category}`;
-                       return `Last week, ${wK} of every 100 \`${KK.death}\` events${pK} happened at ${vc(iK)} (height y ${iK.y})`
+                         sw = "" === ww.category ? "" : ` in ${ww.category}`;
+                       return `Last week, ${dw} of every 100 \`${ww.death}\` events${sw} happened at ${Dc(xw)} (height y ${xw.y})`
```

#### 1661. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17291` → after: `L17291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17291) · [Before (L17291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17291)

```diff
-                       const iK = (0, mA.C)(KK).split(" ").map(zL);
+                       const xw = (0, Xo.E)(ww).split(" ").map(Zy);
```

#### 1662. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17293-L17294` → after: `L17293-L17294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17293-L17294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17293-L17294) · [Before (L17293-L17294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17293-L17294)

```diff
-                       const pK = new Set(wK.events.flatMap((wK => wK.eventType === KK ? wK.where.split(";").map(fU.i) : [])));
-                       for (const AK of null !== (aK = wK.calls) && void 0 !== aK ? aK : []) {
+                       const sw = new Set(dw.events.flatMap((dw => dw.eventType === ww ? dw.where.split(";").map(lH.j) : [])));
+                       for (const ow of null !== (Kw = dw.calls) && void 0 !== Kw ? Kw : []) {
```

#### 1663. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17296` → after: `L17296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17296) · [Before (L17296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17296)

```diff
-                         if (AK.strings.includes(xL) && void 0 !== AK.line && pK.has((0, fU.i)(AK.where)))
+                         if (ow.strings.includes(Gy) && void 0 !== ow.line && sw.has((0, lH.j)(ow.where)))
```

#### 1664. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17299` → after: `L17299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17299) · [Before (L17299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17299)

```diff
-                             if (zL((0, mA.C)(wK)) === iK[0]) return wK
+                             if (Zy((0, Xo.E)(dw)) === xw[0]) return dw
```

#### 1665. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17307` → after: `L17307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17307) · [Before (L17307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17307)

```diff
-                       const iK = (0, mA.C)(KK).split(" ").map(zL).filter((KK => KK.length >= mL));
+                       const xw = (0, Xo.E)(ww).split(" ").map(Zy).filter((ww => ww.length >= By));
```

#### 1666. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17309` → after: `L17309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17309) · [Before (L17309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17309)

```diff
-                         const wK = (0, mA.C)(KK).split(" ");
+                         const dw = (0, Xo.E)(ww).split(" ");
```

#### 1667. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17325-L17326` → after: `L17325-L17326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17325-L17326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17325-L17326) · [Before (L17325-L17326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17325-L17326)

```diff
-                         } = KK, pK = "values" === iK.kind ? iK.values[0].name : "spot" === iK.kind ? iK.value : "", aK = (0, mA.C)(`${KK.name} ${pK}`).split(" "), AK = (0, mA.C)(KK.eventType).split(" ");
-                         return !aK.some((KK => GL.test(KK))) && !EL.test(AK[0]) && null === (0, qr.i)(KK.eventType, KK.name, wK)
+                         } = ww, sw = "values" === xw.kind ? xw.values[0].name : "spot" === xw.kind ? xw.value : "", Kw = (0, Xo.E)(`${ww.name} ${sw}`).split(" "), ow = (0, Xo.E)(ww.eventType).split(" ");
+                         return !Kw.some((ww => gy.test(ww))) && !wE.test(ow[0]) && null === (0, EW.k)(ww.eventType, ww.name, dw)
```

#### 1668. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17352-L17353` → after: `L17352-L17353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17352-L17353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17352-L17353) · [Before (L17352-L17353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17352-L17353)

```diff
-                           if ("count" === iK.kind) return [`${(0,mA.i)(iK.players)} ${wK("players did it so far")} `, pK];
-                           if ("values" === iK.kind) return [`${(iK.isFirstAndLast?iK.values:iK.values.slice(0,nL)).map((KK=>{let{name:iK,players:pK}=KK;return`
+                           if ("count" === xw.kind) return [`${(0,Xo.j)(xw.players)} ${dw("players did it so far")} `, sw];
+                           if ("values" === xw.kind) return [`${(xw.isFirstAndLast?xw.values:xw.values.slice(0,sE)).map((ww=>{let{name:xw,players:sw}=ww;return`
```

#### 1669. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17357` → after: `L17357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17357) · [Before (L17357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17357)

```diff
-                               (0, mA.i)(pK)
+                               (0, Xo.j)(sw)
```

#### 1670. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17362` → after: `L17362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17362) · [Before (L17362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17362)

```diff
-                             `})).join(iK.isFirstAndLast?" \u2026 ":", ")} (${wK("so far")}) `, pK
+                             `})).join(xw.isFirstAndLast?" \u2026 ":", ")} (${dw("so far")}) `, sw
```

#### 1671. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17367` → after: `L17367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17367) · [Before (L17367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17367)

```diff
-                           label: [`${iK("Your")} `, {
+                           label: [`${xw("Your")} `, {
```

#### 1672. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17372` → after: `L17372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17372) · [Before (L17372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17372)

```diff
-                           label: [`${iK("Your")} ${(0,mA.C)(pK.eventType)} ${iK("leaderboard")} (`, {
+                           label: [`${xw("Your")} ${(0,Xo.E)(sw.eventType)} ${xw("leaderboard")} (`, {
```

#### 1673. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17382` → after: `L17382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17382) · [Before (L17382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17382)

```diff
-                         label: [`${iK("Your")} `, {
+                         label: [`${xw("Your")} `, {
```

#### 1674. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17384` → after: `L17384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R17384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L17384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L17384) · [Before (L17384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/119.js#L17384)

```diff
-                         }, ` ${iK("event")}`],
+                         }, ` ${xw("event")}`],
```
