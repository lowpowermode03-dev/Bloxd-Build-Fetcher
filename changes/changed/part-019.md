# Changed — Bundle Modifications Report (Part 019 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `19 / 123` (**376** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (2882 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1551. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15945-L15946` → after: `L15903-L15904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15903-L15904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15903-L15904) · [Before (L15945-L15946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15945-L15946)

```diff
-                       const Bt = rt.map((tt => tt.length > 2 && /[^aeiou]y$/.test(tt) ? `${(0,qN.i)(tt.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(tt) ? `${(0,qN.i)(tt.slice(0,-1))}(?:e?s|e)?` : `${(0,qN.i)(tt)}(?:e?s)?`)).join("[\\s_-]*");
-                       return (0, zN.d)(tt, new RegExp(`${Bt}(?![a-z\\d])`), (0, zN.l)("a-z\\d")).length > 0
+                       const QZ = fZ.map((ZZ => ZZ.length > 2 && /[^aeiou]y$/.test(ZZ) ? `${(0,TG.e)(ZZ.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(ZZ) ? `${(0,TG.e)(ZZ.slice(0,-1))}(?:e?s|e)?` : `${(0,TG.e)(ZZ)}(?:e?s)?`)).join("[\\s_-]*");
+                       return (0, RG.h)(ZZ, new RegExp(`${QZ}(?![a-z\\d])`), (0, RG.k)("a-z\\d")).length > 0
```

#### 1552. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15955` → after: `L15913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15913) · [Before (L15955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15955)

```diff
-                         Nt = new RegExp(`^(?:${aQ})$`).test(St) && Bt.length > 1 ? Bt.slice(0, -1) : Bt,
+                         GZ = new RegExp(`^(?:${iJ})$`).test(sZ) && QZ.length > 1 ? QZ.slice(0, -1) : QZ,
```

#### 1553. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15979` → after: `L15937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15937) · [Before (L15979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15979)

```diff
-                       if ((null !== (Bt = tt.match(/[A-Za-z][\w'-]*/g)) && void 0 !== Bt ? Bt : []).length >= 3 && ! function(tt) {
+                       if ((null !== (QZ = ZZ.match(/[A-Za-z][\w'-]*/g)) && void 0 !== QZ ? QZ : []).length >= 3 && ! function(ZZ) {
```

#### 1554. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15981` → after: `L15939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15939) · [Before (L15981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15981)

```diff
-                           const Bt = null !== (rt = tt.replace(oQ, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== rt ? rt : [],
+                           const QZ = null !== (fZ = ZZ.replace(RJ, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== fZ ? fZ : [],
```

#### 1555. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15988` → after: `L15946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15946) · [Before (L15988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15988)

```diff
-                           if ((!/^[A-Z]/.test(gt[0]) || eQ.test(tt.slice(0, gt.index))) && tw(rt)) St(rt, gt.index + gt[0].length - rt.length, null !== (Nt = gt[1]) && void 0 !== Nt ? Nt : null)
+                           if ((!/^[A-Z]/.test(pZ[0]) || mJ.test(ZZ.slice(0, pZ.index))) && fc(fZ)) sZ(fZ, pZ.index + pZ[0].length - fZ.length, null !== (GZ = pZ[1]) && void 0 !== GZ ? GZ : null)
```

#### 1556. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L15995` → after: `L15953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15953) · [Before (L15995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L15995)

```diff
-                       const Bt = null !== (rt = GQ(tt).pop()) && void 0 !== rt ? rt : "";
+                       const QZ = null !== (fZ = jJ(ZZ).pop()) && void 0 !== fZ ? fZ : "";
```

#### 1557. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16004` → after: `L15962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15962) · [Before (L16004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16004)

```diff
-                           Bt.push(null !== (kt = null !== (St = rt[1]) && void 0 !== St ? St : rt[2]) && void 0 !== kt ? kt : rt[3])
+                           QZ.push(null !== (aZ = null !== (sZ = fZ[1]) && void 0 !== sZ ? sZ : fZ[2]) && void 0 !== aZ ? aZ : fZ[3])
```

#### 1558. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16010` → after: `L15968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R15968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L15968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L15968) · [Before (L16010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16010)

```diff
-                         Bt.push(null !== (Nt = gt[1]) && void 0 !== Nt ? Nt : gt[2])
+                         QZ.push(null !== (GZ = pZ[1]) && void 0 !== GZ ? GZ : pZ[2])
```

#### 1559. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16042` → after: `L16000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16000) · [Before (L16042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16042)

```diff
-                       const Bt = null !== (rt = GQ(tt).pop()) && void 0 !== rt ? rt : "";
+                       const QZ = null !== (fZ = jJ(ZZ).pop()) && void 0 !== fZ ? fZ : "";
```

#### 1560. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16058-L16059` → after: `L16016-L16017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16016-L16017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16016-L16017) · [Before (L16058-L16059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16058-L16059)

```diff
-                         nt = null === (kt = null === dt ? null !== (St = null === xt || void 0 === xt ? void 0 : xt[2]) && void 0 !== St ? St : null === xt || void 0 === xt ? void 0 : xt[3] : null !== (Nt = null !== (gt = dt[1]) && void 0 !== gt ? gt : dt[2]) && void 0 !== Nt ? N … [truncated]
-                         Ut = (null !== (Lt = null !== (Yt = null === dt || void 0 === dt ? void 0 : dt[4]) && void 0 !== Yt ? Yt : null === xt || void 0 === xt ? void 0 : xt[1]) && void 0 !== Lt ? Lt : "").toLowerCase();
+                         CZ = null === (aZ = null === gZ ? null !== (sZ = null === IZ || void 0 === IZ ? void 0 : IZ[2]) && void 0 !== sZ ? sZ : null === IZ || void 0 === IZ ? void 0 : IZ[3] : null !== (GZ = null !== (pZ = gZ[1]) && void 0 !== pZ ? pZ : gZ[2]) && void 0 !== GZ ? G … [truncated]
+                         KZ = (null !== (yZ = null !== (rZ = null === gZ || void 0 === gZ ? void 0 : gZ[4]) && void 0 !== rZ ? rZ : null === IZ || void 0 === IZ ? void 0 : IZ[1]) && void 0 !== yZ ? yZ : "").toLowerCase();
```

#### 1561. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16065` → after: `L16023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16023) · [Before (L16065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16065)

```diff
-                         return [...rt.names.filter((tt => (0, zN.d)(rt.gameText, new RegExp(`${(0,qN.i)(tt.toLowerCase())}(?![\\w$])`), (0, zN.l)("\\w$")).length > 0)), ...(null !== (it = null === Bt || void 0 === Bt ? void 0 : Bt.events) && void 0 !== it ? it : []).flatMap((tt = … [truncated]
+                         return [...fZ.names.filter((ZZ => (0, RG.h)(fZ.gameText, new RegExp(`${(0,TG.e)(ZZ.toLowerCase())}(?![\\w$])`), (0, RG.k)("\\w$")).length > 0)), ...(null !== (uZ = null === QZ || void 0 === QZ ? void 0 : QZ.events) && void 0 !== uZ ? uZ : []).flatMap((ZZ = … [truncated]
```

#### 1562. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16070` → after: `L16028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16028) · [Before (L16070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16070)

```diff
-                         })), ...(null !== (Wt = null === Bt || void 0 === Bt ? void 0 : Bt.calls) && void 0 !== Wt ? Wt : []).flatMap((tt => {
+                         })), ...(null !== (qZ = null === QZ || void 0 === QZ ? void 0 : QZ.calls) && void 0 !== qZ ? qZ : []).flatMap((ZZ => {
```

#### 1563. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16084` → after: `L16042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16042) · [Before (L16084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16084)

```diff
-                       return [...rt.texts, ...(null !== (Dt = null === Bt || void 0 === Bt ? void 0 : Bt.messages) && void 0 !== Dt ? Dt : []).map((tt => {
+                       return [...fZ.texts, ...(null !== (NZ = null === QZ || void 0 === QZ ? void 0 : QZ.messages) && void 0 !== NZ ? NZ : []).map((ZZ => {
```

#### 1564. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16089` → after: `L16047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16047) · [Before (L16089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16089)

```diff
-                       }))].some((tt => ` ${Dw(tt)} `.includes(` ${Mt} `))) ? {
+                       }))].some((ZZ => ` ${gc(ZZ)} `.includes(` ${vZ} `))) ? {
```

#### 1565. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16102` → after: `L16060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16060) · [Before (L16102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16102)

```diff
-                       for (const [, kt] of(0, zN.d)(Yx(tt), Mw, zN.m)) rt.has(kt) || Nx.includes(kt) || Bt.includes(kt) || Bt.push(kt);
+                       for (const [, aZ] of(0, RG.h)(II(ZZ), uc, RG.o)) fZ.has(aZ) || rI.includes(aZ) || QZ.includes(aZ) || QZ.push(aZ);
```

#### 1566. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16118` → after: `L16076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16076) · [Before (L16118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16118)

```diff
-                       if (void 0 === kt || 0 === kt.length || !Ww.test(`${null!==tt&&void 0!==tt?tt:""}\n${null!==Bt&&void 0!==Bt?Bt:""}`)) return null;
+                       if (void 0 === aZ || 0 === aZ.length || !zc.test(`${null!==ZZ&&void 0!==ZZ?ZZ:""}\n${null!==QZ&&void 0!==QZ?QZ:""}`)) return null;
```

#### 1567. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16125` → after: `L16083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16083) · [Before (L16125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16125)

```diff
-                           return null !== (rt = Kw[tt.toLowerCase()]) && void 0 !== rt ? rt : Number(tt)
+                           return null !== (fZ = oc[ZZ.toLowerCase()]) && void 0 !== fZ ? fZ : Number(ZZ)
```

#### 1568. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16134` → after: `L16092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16092) · [Before (L16134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16134)

```diff
-                       const Nt = kt.reduce(((tt, rt) => rt.timeMs < tt.timeMs ? rt : tt));
+                       const GZ = aZ.reduce(((ZZ, fZ) => fZ.timeMs < ZZ.timeMs ? fZ : ZZ));
```

#### 1569. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16203` → after: `L16161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16161) · [Before (L16203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16203)

```diff
-                       return (0, zN.d)(tt, new RegExp(`${(0,qN.f)(rt)}(?![\\w$])`, "g"), zN.m).flatMap((Bt => /(?:^|[{,\n])\s*$/.test(tt.slice(0, Bt.index)) && /^\s*:/.test(tt.slice(Bt.index + rt.length)) ? [] : [Bt.index]))
+                       return (0, RG.h)(ZZ, new RegExp(`${(0,TG.d)(fZ)}(?![\\w$])`, "g"), RG.o).flatMap((QZ => /(?:^|[{,\n])\s*$/.test(ZZ.slice(0, QZ.index)) && /^\s*:/.test(ZZ.slice(QZ.index + fZ.length)) ? [] : [QZ.index]))
```

#### 1570. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16261` → after: `L16219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16219) · [Before (L16261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16261)

```diff
-                       const St = null === (kt = new RegExp(`\\b${tt}\\s*\\(([^()]*)\\)`).exec(rt)) || void 0 === kt ? void 0 : kt[1],
+                       const sZ = null === (aZ = new RegExp(`\\b${ZZ}\\s*\\(([^()]*)\\)`).exec(fZ)) || void 0 === aZ ? void 0 : aZ[1],
```

#### 1571. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16266` → after: `L16224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16224) · [Before (L16266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16266)

```diff
-                       })) : Object.hasOwn(fY.t, tt) ? fY.t[tt] : void 0
+                       })) : Object.hasOwn(cr.w, ZZ) ? cr.w[ZZ] : void 0
```

#### 1572. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16275` → after: `L16233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16233) · [Before (L16275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16275)

```diff
-                         gt = new Map((null !== (Bt = rt.functions) && void 0 !== Bt ? Bt : []).map((tt => [tt.name, tt]))),
+                         pZ = new Map((null !== (QZ = fZ.functions) && void 0 !== QZ ? QZ : []).map((ZZ => [ZZ.name, ZZ]))),
```

#### 1573. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16281` → after: `L16239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16239) · [Before (L16281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16281)

```diff
-                         })) || fY.p.has(tt))),
+                         })) || cr.t.has(ZZ))),
```

#### 1574. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16288` → after: `L16246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16246) · [Before (L16288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16288)

```diff
-                             return [...rt.events, ...null !== (Bt = rt.messages) && void 0 !== Bt ? Bt : [], ...null !== (kt = rt.calls) && void 0 !== kt ? kt : []].some((rt => {
+                             return [...fZ.events, ...null !== (QZ = fZ.messages) && void 0 !== QZ ? QZ : [], ...null !== (aZ = fZ.calls) && void 0 !== aZ ? aZ : []].some((fZ => {
```

#### 1575. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16292` → after: `L16250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16250) · [Before (L16292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16292)

```diff
-                               return (0, ax.l)(Bt).some((rt => "tick" === rt[0] && rt.slice(1).includes(tt)))
+                               return (0, PI.g)(QZ).some((fZ => "tick" === fZ[0] && fZ.slice(1).includes(ZZ)))
```

#### 1576. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16310` → after: `L16268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16268) · [Before (L16310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16310)

```diff
-                       const xt = null !== (kt = null === (St = rt.callbacks.find((tt => tt.name === Dt))) || void 0 === St ? void 0 : St.idNames) && void 0 !== kt ? kt : [];
+                       const IZ = null !== (aZ = null === (sZ = fZ.callbacks.find((ZZ => ZZ.name === NZ))) || void 0 === sZ ? void 0 : sZ.idNames) && void 0 !== aZ ? aZ : [];
```

#### 1577. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16333` → after: `L16291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16291) · [Before (L16333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16333)

```diff
-                       if (null === rt || null === Bt || void 0 === Bt || tt.length > qN.w || !Ci(tt).isBalanced) return St;
+                       if (null === fZ || null === QZ || void 0 === QZ || ZZ.length > TG.t || !tu(ZZ).isBalanced) return sZ;
```

#### 1578. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16347` → after: `L16305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16305) · [Before (L16347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16347)

```diff
-                         }) : kt || "tick" !== dt || !sw(Lt, Yt) || 0 !== (null !== (gt = null === xt || void 0 === xt ? void 0 : xt.idNames) && void 0 !== gt ? gt : []).length || /getPlayerIds|\b(?:return|break|continue|function|setTimeout|setInterval)\b|=>/.test(Lt) ? !kt && "ti … [truncated]
+                         }) : aZ || "tick" !== gZ || !ic(yZ, rZ) || 0 !== (null !== (pZ = null === IZ || void 0 === IZ ? void 0 : IZ.idNames) && void 0 !== pZ ? pZ : []).length || /getPlayerIds|\b(?:return|break|continue|function|setTimeout|setInterval)\b|=>/.test(yZ) ? !aZ && "ti … [truncated]
```

#### 1579. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16349` → after: `L16307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16307) · [Before (L16349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16349)

```diff
-                           const gt = (null !== (kt = Bt.functions) && void 0 !== kt ? kt : []).find((rt => {
+                           const pZ = (null !== (aZ = QZ.functions) && void 0 !== aZ ? aZ : []).find((fZ => {
```

#### 1580. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16355-L16356` → after: `L16313-L16314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16313-L16314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16313-L16314) · [Before (L16355-L16356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16355-L16356)

```diff
-                             Lt = void 0 === gt && /\bplayer\b/.test(null !== (St = fY.p.get(tt)) && void 0 !== St ? St : ""),
-                             Yt = null !== (Nt = null === gt || void 0 === gt ? void 0 : gt.params) && void 0 !== Nt ? Nt : Jw(tt, rt, Bt);
+                             yZ = void 0 === pZ && /\bplayer\b/.test(null !== (sZ = cr.t.get(ZZ)) && void 0 !== sZ ? sZ : ""),
+                             rZ = null !== (GZ = null === pZ || void 0 === pZ ? void 0 : pZ.params) && void 0 !== GZ ? GZ : Vc(ZZ, fZ, QZ);
```

#### 1581. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16360` → after: `L16318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16318) · [Before (L16360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16360)

```diff
-                             kt = [...tt.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,qN.f)(rt)}\\s*,`, "g"))];
+                             aZ = [...ZZ.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,TG.d)(fZ)}\\s*,`, "g"))];
```

#### 1582. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16365` → after: `L16323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16323) · [Before (L16365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16365)

```diff
-                           for (const Nt of rt.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,qN.f)(Bt)}\\s*,\\s*`, "g"))) kt += `${tt.slice(St,Nt.index)}api.broadcastMessage(`, St = Nt.index + Nt[0].length;
+                           for (const GZ of fZ.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,TG.d)(QZ)}\\s*,\\s*`, "g"))) aZ += `${ZZ.slice(sZ,GZ.index)}api.broadcastMessage(`, sZ = GZ.index + GZ[0].length;
```

#### 1583. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16374-L16375` → after: `L16332-L16333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16332-L16333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16332-L16333) · [Before (L16374-L16375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16374-L16375)

```diff
-                           gt = null !== (kt = tt.loopName) && void 0 !== kt ? kt : 1 === St.playerParams.length ? St.playerParams[0] : null,
-                           Lt = null !== gt && new RegExp(`\\bapi\\s*\\.\\s*(?:${ww})\\s*\\(\\s*${(0,qN.f)(gt)}\\s*[,)]`).test(Nt);
+                           pZ = null !== (aZ = ZZ.loopName) && void 0 !== aZ ? aZ : 1 === sZ.playerParams.length ? sZ.playerParams[0] : null,
+                           yZ = null !== pZ && new RegExp(`\\bapi\\s*\\.\\s*(?:${bc})\\s*\\(\\s*${(0,TG.d)(pZ)}\\s*[,)]`).test(GZ);
```

#### 1584. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16383` → after: `L16341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16341) · [Before (L16383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16383)

```diff
-                             for (const Nt of pw(tt).matchAll(new RegExp(`!\\s*([A-Za-z_$][\\w$]*)\\s*\\[\\s*${(0,qN.f)(Bt)}\\s*\\]`, "g"))) {
+                             for (const GZ of Ec(ZZ).matchAll(new RegExp(`!\\s*([A-Za-z_$][\\w$]*)\\s*\\[\\s*${(0,TG.d)(QZ)}\\s*\\]`, "g"))) {
```

#### 1585. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16385` → after: `L16343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16343) · [Before (L16385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16385)

```diff
-                                 Bt = new RegExp(`(?:^|[^\\w$.])${(0,qN.f)(tt)}\\s*\\[[^\\]]*\\]\\s*=(?!=)`).test(rt);
+                                 QZ = new RegExp(`(?:^|[^\\w$.])${(0,TG.d)(ZZ)}\\s*\\[[^\\]]*\\]\\s*=(?!=)`).test(fZ);
```

#### 1586. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16390` → after: `L16348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16348) · [Before (L16390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16390)

```diff
-                           return void(null !== rt && null !== Yt && null !== Yt.cond && (tt.code = [`if (${Yt.cond}) {`, `${Qw}${rt}[${gt}] = true${Dt}`, ...Yt.body.map(zw), "}"].join("\n"), tt.flagNames = [rt]))
+                           return void(null !== fZ && null !== rZ && null !== rZ.cond && (ZZ.code = [`if (${rZ.cond}) {`, `${cc}${fZ}[${pZ}] = true${NZ}`, ...rZ.body.map(Oc), "}"].join("\n"), ZZ.flagNames = [fZ]))
```

#### 1587. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16395-L16396` → after: `L16353-L16354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16353-L16354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16353-L16354) · [Before (L16395-L16396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16395-L16396)

```diff
-                               const St = new Set(null !== (Bt = rt.declaredNames) && void 0 !== Bt ? Bt : []);
-                               return null !== (kt = mw.find((rt => !St.has(rt) && 0 === aw(tt, rt).length))) && void 0 !== kt ? kt : mw[mw.length - 1]
+                               const sZ = new Set(null !== (QZ = fZ.declaredNames) && void 0 !== QZ ? QZ : []);
+                               return null !== (aZ = Mc.find((fZ => !sZ.has(fZ) && 0 === tc(ZZ, fZ).length))) && void 0 !== aZ ? aZ : Mc[Mc.length - 1]
```

#### 1588. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16398-L16400` → after: `L16356-L16358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16356-L16358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16356-L16358) · [Before (L16398-L16400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16398-L16400)

```diff
-                             kt = `!${rt}.has(${gt})`,
-                             Lt = null === Yt.cond ? kt : `${function(tt){return/\|\||\?(?!\.)/.test(pw(tt))?`(${tt})`:tt}(Yt.cond)} && ${kt}`;
-                           return tt.code = [`if (${Lt}) {`, `${Qw}${rt}.add(${gt})${Dt}`, ...Yt.body.map(zw), "}"].join("\n"), void(tt.once = {
+                             aZ = `!${fZ}.has(${pZ})`,
+                             yZ = null === rZ.cond ? aZ : `${function(ZZ){return/\|\||\?(?!\.)/.test(Ec(ZZ))?`(${ZZ})`:ZZ}(rZ.cond)} && ${aZ}`;
+                           return ZZ.code = [`if (${yZ}) {`, `${cc}${fZ}.add(${pZ})${NZ}`, ...rZ.body.map(Oc), "}"].join("\n"), void(ZZ.once = {
```

#### 1589. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16402` → after: `L16360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16360) · [Before (L16402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16402)

```diff
-                             line: `const ${rt} = new Set()`,
+                             line: `const ${fZ} = new Set()`,
```

#### 1590. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16408` → after: `L16366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16366) · [Before (L16408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16408)

```diff
-                       }(St, rt, Bt), null !== St.loopName && (St.code = [`for (const ${St.loopName} of api.getPlayerIds()) {`, ...Tw(St.code).map(zw), "}"].join("\n"))), St
+                       }(sZ, fZ, QZ), null !== sZ.loopName && (sZ.code = [`for (const ${sZ.loopName} of api.getPlayerIds()) {`, ...Uc(sZ.code).map(Oc), "}"].join("\n"))), sZ
```

#### 1591. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16419-L16420` → after: `L16377-L16378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16377-L16378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16377-L16378) · [Before (L16419-L16420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16419-L16420)

```diff
-                       Iw = (tt, rt) => `(?<${tt}>${Hw})\\s*\\[\\s*(?<${rt}>${Hw})\\s*\\]`,
-                       Gw = new RegExp(`^\\s*api\\s*\\.\\s*(?<call>sendMessage|sendFlyingMiddleMessage)\\s*\\(\\s*(?<id>${Hw})\\s*,\\s*(?<open>\\[\\s*)?(?<quote>["'])(?<text>(?:(?!\\k<quote>)[^\\\\\\n])*)\\k<quote>(?<close>\\s*\\])?(?<rest>\\s*,[^;\\n]*)?\\)\\s*(?<semi>;?)\\s*$`),
+                       xc = (ZZ, fZ) => `(?<${ZZ}>${mc})\\s*\\[\\s*(?<${fZ}>${mc})\\s*\\]`,
+                       wc = new RegExp(`^\\s*api\\s*\\.\\s*(?<call>sendMessage|sendFlyingMiddleMessage)\\s*\\(\\s*(?<id>${mc})\\s*,\\s*(?<open>\\[\\s*)?(?<quote>["'])(?<text>(?:(?!\\k<quote>)[^\\\\\\n])*)\\k<quote>(?<close>\\s*\\])?(?<rest>\\s*,[^;\\n]*)?\\)\\s*(?<semi>;?)\\s*$`),
```

#### 1592. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16424-L16425` → after: `L16382-L16383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16382-L16383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16382-L16383) · [Before (L16424-L16425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16424-L16425)

```diff
-                       rh = new RegExp(`^\\s*(?:var|let|const)\\s+(${Hw})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*-\\s*(${Hw})\\s*;?\\s*$`),
-                       Bh = new RegExp(`^\\s*(?:var|let|const)\\s+(${Hw})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*;?\\s*$`),
+                       fb = new RegExp(`^\\s*(?:var|let|const)\\s+(${mc})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*-\\s*(${mc})\\s*;?\\s*$`),
+                       Qb = new RegExp(`^\\s*(?:var|let|const)\\s+(${mc})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*;?\\s*$`),
```

#### 1593. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16438-L16440` → after: `L16396-L16398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16396-L16398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16396-L16398) · [Before (L16438-L16440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16438-L16440)

```diff
-                       Lh = new RegExp(`^\\s*(?:if\\s*\\(\\s*!\\s*${Iw("checked","checkedId")}\\s*\\)\\s*)?${Iw("table","id")}\\s*=\\s*${vw}\\s*(?:;|\\n)\\s*`),
-                       Yh = new RegExp(`^(?<now>${vw})\\s*-\\s*(?:${Iw("table","id")}|\\(\\s*${Iw("orTable","orId")}\\s*\\|\\|\\s*0\\s*\\))\\s*(?<op>>=?)\\s*(?<ms>\\d+)$`),
-                       Dh = new RegExp(`^!\\s*${Iw("table","id")}$`),
+                       yb = new RegExp(`^\\s*(?:if\\s*\\(\\s*!\\s*${xc("checked","checkedId")}\\s*\\)\\s*)?${xc("table","id")}\\s*=\\s*${lc}\\s*(?:;|\\n)\\s*`),
+                       rb = new RegExp(`^(?<now>${lc})\\s*-\\s*(?:${xc("table","id")}|\\(\\s*${xc("orTable","orId")}\\s*\\|\\|\\s*0\\s*\\))\\s*(?<op>>=?)\\s*(?<ms>\\d+)$`),
+                       Nb = new RegExp(`^!\\s*${xc("table","id")}$`),
```

#### 1594. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16446` → after: `L16404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16404) · [Before (L16446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16446)

```diff
-                       return new Set([...tt.matchAll(ax.d)].map((tt => {
+                       return new Set([...ZZ.matchAll(PI.c)].map((ZZ => {
```

#### 1595. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16455` → after: `L16413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16413) · [Before (L16455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16455)

```diff
-                       return null !== (kt = tt.find((tt => !St.has(tt) && 0 === (0, zN.d)(rt, new RegExp(`${tt}(?![\\w$])`), zN.m).length))) && void 0 !== kt ? kt : null
+                       return null !== (aZ = ZZ.find((ZZ => !sZ.has(ZZ) && 0 === (0, RG.h)(fZ, new RegExp(`${ZZ}(?![\\w$])`), RG.o).length))) && void 0 !== aZ ? aZ : null
```

#### 1596. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16465` → after: `L16423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16423) · [Before (L16465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16465)

```diff
-                         for (const gt of [...tt.callbacks, ...null !== (kt = tt.functions) && void 0 !== kt ? kt : []]) {
+                         for (const pZ of [...ZZ.callbacks, ...null !== (aZ = ZZ.functions) && void 0 !== aZ ? aZ : []]) {
```

#### 1597. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16467` → after: `L16425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16425) · [Before (L16467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16467)

```diff
-                           for (const tt of null !== (St = null === (Nt = gt.body) || void 0 === Nt ? void 0 : Nt.next) && void 0 !== St ? St : []) {
+                           for (const ZZ of null !== (sZ = null === (GZ = pZ.body) || void 0 === GZ ? void 0 : GZ.next) && void 0 !== sZ ? sZ : []) {
```

#### 1598. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16483-L16484` → after: `L16441-L16442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16441-L16442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16441-L16442) · [Before (L16483-L16484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16483-L16484)

```diff
-                       for (const [Nt, gt] of Bt)(0, zN.d)(tt, new RegExp(`${Nt}(?![\\w$])`), zN.m).length > 0 && St.push(gt);
-                       for (const Nt of (0, zN.d)(tt, new RegExp(`(api|Date)\\.now\\(\\)\\s*-\\s*(${Hw})(?![\\w$.[(])`, "g"), zN.m)) St.push({
+                       for (const [GZ, pZ] of QZ)(0, RG.h)(ZZ, new RegExp(`${GZ}(?![\\w$])`), RG.o).length > 0 && sZ.push(pZ);
+                       for (const GZ of (0, RG.h)(ZZ, new RegExp(`(api|Date)\\.now\\(\\)\\s*-\\s*(${mc})(?![\\w$.[(])`, "g"), RG.o)) sZ.push({
```

#### 1599. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16489` → after: `L16447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16447) · [Before (L16489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16489)

```diff
-                         for (const rt of (0, zN.d)(tt, new RegExp(`${Nt}\\s*-\\s*(${Hw})(?![\\w$.[(])`, "g"), zN.m)) St.push({
+                         for (const fZ of (0, RG.h)(ZZ, new RegExp(`${GZ}\\s*-\\s*(${mc})(?![\\w$.[(])`, "g"), RG.o)) sZ.push({
```

#### 1600. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16498` → after: `L16456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16456) · [Before (L16498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16498)

```diff
-                         return `${Bt} ${rt}`
+                         return `${QZ} ${fZ}`
```

#### 1601. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16537` → after: `L16495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16495) · [Before (L16537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16537)

```diff
-                       } = Kt[0], jt = dt.slice(0, it.index), Pt = ["" === jt ? null : `${Dt}${jt}${Dt}`, Zt, `${Dt}${dt.slice(it.index+it[1].length)}${Dt}`].filter((tt => null !== tt)).join(" + ");
+                       } = hZ[0], WZ = gZ.slice(0, uZ.index), SZ = ["" === WZ ? null : `${NZ}${WZ}${NZ}`, oZ, `${NZ}${gZ.slice(uZ.index+uZ[1].length)}${NZ}`].filter((ZZ => null !== ZZ)).join(" + ");
```

#### 1602. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16539` → after: `L16497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16497) · [Before (L16539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16539)

```diff
-                         code: [`for (const ${Lt} of api.getPlayerIds()) {`, `${ow}const ${Zt} = Math.ceil((${wt} - (${Ot}.now() - ${ht})) / ${Wt})${Ut}`, `${ow}if (${Zt} > 0 && ${Xt}[${Lt}] !== ${Zt}) {`, `${ow}${ow}${Xt}[${Lt}] = ${Zt}${Ut}`, `${ow}${ow}api.${gt}(${Lt}, ${void 0 … [truncated]
+                         code: [`for (const ${yZ} of api.getPlayerIds()) {`, `${Tc}const ${oZ} = Math.ceil((${cZ} - (${AZ}.now() - ${bZ})) / ${qZ})${KZ}`, `${Tc}if (${oZ} > 0 && ${nZ}[${yZ}] !== ${oZ}) {`, `${Tc}${Tc}${nZ}[${yZ}] = ${oZ}${KZ}`, `${Tc}${Tc}api.${pZ}(${yZ}, ${void 0 … [truncated]
```

#### 1603. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16554` → after: `L16512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16512) · [Before (L16554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16554)

```diff
-                       const Yt = null === gt ? tt : tt.slice(gt[0].length),
+                       const rZ = null === pZ ? ZZ : ZZ.slice(pZ[0].length),
```

#### 1604. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16563-L16564` → after: `L16521-L16522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16521-L16522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16521-L16522) · [Before (L16563-L16564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16563-L16564)

```diff
-                             table: null !== (Bt = St.table) && void 0 !== Bt ? Bt : St.orTable,
-                             id: null !== (kt = St.id) && void 0 !== kt ? kt : St.orId,
+                             table: null !== (QZ = sZ.table) && void 0 !== QZ ? QZ : sZ.orTable,
+                             id: null !== (aZ = sZ.id) && void 0 !== aZ ? aZ : sZ.orId,
```

#### 1605. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16595` → after: `L16553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16553) · [Before (L16595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16595)

```diff
-                         return "tick" === rt && (null !== Bt && void 0 !== Bt ? Bt : []).includes(it)
+                         return "tick" === fZ && (null !== QZ && void 0 !== QZ ? QZ : []).includes(uZ)
```

#### 1606. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16598` → after: `L16556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16556) · [Before (L16598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16598)

```diff
-                       const wt = null !== (kt = null === Kt || void 0 === Kt ? void 0 : Kt.table) && void 0 !== kt ? kt : Mh(gh, tt, Bt);
+                       const cZ = null !== (aZ = null === hZ || void 0 === hZ ? void 0 : hZ.table) && void 0 !== aZ ? aZ : vb(pb, ZZ, QZ);
```

#### 1607. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16600` → after: `L16558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16558) · [Before (L16600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16600)

```diff
-                       const ht = new RegExp(`^${wt.replace(/\$/g,"\\$")}\\s*\\[\\s*${it.replace(/\$/g,"\\$")}\\s*\\]\\s*=\\s*true$`),
+                       const bZ = new RegExp(`^${cZ.replace(/\$/g,"\\$")}\\s*\\[\\s*${uZ.replace(/\$/g,"\\$")}\\s*\\]\\s*=\\s*true$`),
```

#### 1608. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16612` → after: `L16570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16570) · [Before (L16612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16612)

```diff
-                         jt = new RegExp(`^api\\s*\\.\\s*\\w+\\s*\\(\\s*${it.replace(/\$/g,"\\$")}\\s*[,)][\\s\\S]*\\)$`),
+                         WZ = new RegExp(`^api\\s*\\.\\s*\\w+\\s*\\(\\s*${uZ.replace(/\$/g,"\\$")}\\s*[,)][\\s\\S]*\\)$`),
```

#### 1609. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16621-L16622` → after: `L16579-L16580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16579-L16580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16579-L16580) · [Before (L16621-L16622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16621-L16622)

```diff
-                               return (null !== rt && void 0 !== rt ? rt : []).flatMap((tt => null === tt ? [] : [tt]))
-                             })), ...[...Bt.callbacks, ...null !== (kt = Bt.functions) && void 0 !== kt ? kt : []].flatMap((tt => {
+                               return (null !== fZ && void 0 !== fZ ? fZ : []).flatMap((ZZ => null === ZZ ? [] : [ZZ]))
+                             })), ...[...QZ.callbacks, ...null !== (aZ = QZ.functions) && void 0 !== aZ ? aZ : []].flatMap((ZZ => {
```

#### 1610. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16627` → after: `L16585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16585) · [Before (L16627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16627)

```diff
-                               return null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.locals) && void 0 !== rt ? rt : []
+                               return null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.locals) && void 0 !== fZ ? fZ : []
```

#### 1611. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16635` → after: `L16593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16593) · [Before (L16635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16635)

```diff
-                           return (0, zN.d)(pw(tt), /[A-Za-z_$][\w$]*(?![\w$])(?!\s*:)/g, zN.m).every((tt => {
+                           return (0, RG.h)(Ec(ZZ), /[A-Za-z_$][\w$]*(?![\w$])(?!\s*:)/g, RG.o).every((ZZ => {
```

#### 1612. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16642` → after: `L16600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16600) · [Before (L16642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16642)

```diff
-                         code: [`for (const ${it} of api.getPlayerIds()) {`, `${ow}if (${Mt}[${it}] === undefined) ${Mt}[${it}] = ${Ut}${bt}`, `${ow}if (!${wt}[${it}] && ${Ut} - ${Mt}[${it}] ${Wt} ${ft}) {`, `${ow}${ow}${wt}[${it}] = true${bt}`, ...Pt.map((tt => `${ow}${ow}${tt}${ … [truncated]
+                         code: [`for (const ${uZ} of api.getPlayerIds()) {`, `${Tc}if (${vZ}[${uZ}] === undefined) ${vZ}[${uZ}] = ${KZ}${eZ}`, `${Tc}if (!${cZ}[${uZ}] && ${KZ} - ${vZ}[${uZ}] ${qZ} ${zZ}) {`, `${Tc}${Tc}${cZ}[${uZ}] = true${eZ}`, ...SZ.map((ZZ => `${Tc}${Tc}${ZZ}${ … [truncated]
```

#### 1613. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16650` → after: `L16608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16608) · [Before (L16650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16650)

```diff
-                       return null === tt || null === rt || null === Bt || void 0 === Bt || void 0 === Bt.declaredNames || tt.length > qN.w || /\/\/|\/\*/.test(tt.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')) || !Ci(tt).isBalanced ? null : null !== (kt = Wh(tt, rt, Bt)) && void … [truncated]
+                       return null === ZZ || null === fZ || null === QZ || void 0 === QZ || void 0 === QZ.declaredNames || ZZ.length > TG.t || /\/\/|\/\*/.test(ZZ.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')) || !tu(ZZ).isBalanced ? null : null !== (aZ = qb(ZZ, fZ, QZ)) && void … [truncated]
```

#### 1614. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16714` → after: `L16672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16672) · [Before (L16714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16714)

```diff
-                           const kt = null === (Bt = new RegExp(`\\b${rt}\\s*\\(([^()]*)\\)`).exec(tt.replace(/[`*]/g, ""))) || void 0 === Bt ? void 0 : Bt[1];
+                           const aZ = null === (QZ = new RegExp(`\\b${fZ}\\s*\\(([^()]*)\\)`).exec(ZZ.replace(/[`*]/g, ""))) || void 0 === QZ ? void 0 : QZ[1];
```

#### 1615. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16721` → after: `L16679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16679) · [Before (L16721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16721)

```diff
-                         Lt = [...new Set([...nx, ...Nt.filter((tt => bh.attacker.test(tt) || bh.victim.test(tt))), ...Object.keys(ch), ...(null !== (kt = Bt.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== kt ? kt : []).filter((tt => bh.attacker.test(tt) || bh.victim.test(tt)))])].filte … [truncated]
+                         yZ = [...new Set([...uI, ...GZ.filter((ZZ => eb.attacker.test(ZZ) || eb.victim.test(ZZ))), ...Object.keys(Lb), ...(null !== (aZ = QZ.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== aZ ? aZ : []).filter((ZZ => eb.attacker.test(ZZ) || eb.victim.test(ZZ)))])].filte … [truncated]
```

#### 1616. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16730` → after: `L16688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16688) · [Before (L16730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16730)

```diff
-                           return (0, zN.d)(tt, new RegExp(`${rt.replace(/\$/g,"\\$")}(?![\\w$])`, "g"), zN.m).every((Bt => !/^\s*(?:\?\.|[.[])/.test(tt.slice(Bt.index + rt.length))))
+                           return (0, RG.h)(ZZ, new RegExp(`${fZ.replace(/\$/g,"\\$")}(?![\\w$])`, "g"), RG.o).every((QZ => !/^\s*(?:\?\.|[.[])/.test(ZZ.slice(QZ.index + fZ.length))))
```

#### 1617. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16758` → after: `L16716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16716) · [Before (L16758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16758)

```diff
-                       if (null === tt || null === rt || null === Bt || void 0 === Bt || void 0 === Bt.declaredNames || (0, fY.n)(Bt) || tt.length > qN.w || yh.test(rt) || null !== xx(tt) || !Ci(tt).isBalanced) return null;
+                       if (null === ZZ || null === fZ || null === QZ || void 0 === QZ || void 0 === QZ.declaredNames || (0, cr.m)(QZ) || ZZ.length > TG.t || Xb.test(fZ) || null !== vI(ZZ) || !tu(ZZ).isBalanced) return null;
```

#### 1618. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16771` → after: `L16729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16729) · [Before (L16771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16771)

```diff
-                         })) || (null !== (kt = Bt.functions) && void 0 !== kt ? kt : []).some((tt => {
+                         })) || (null !== (aZ = QZ.functions) && void 0 !== aZ ? aZ : []).some((ZZ => {
```

#### 1619. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16793` → after: `L16751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16751) · [Before (L16793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16793)

```diff
-                           return (null !== rt && void 0 !== rt ? rt : []).flatMap((tt => null === tt ? [] : [tt]))
+                           return (null !== fZ && void 0 !== fZ ? fZ : []).flatMap((ZZ => null === ZZ ? [] : [ZZ]))
```

#### 1620. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16797` → after: `L16755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16755) · [Before (L16797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16797)

```diff
-                         nt = null === Lt.loopName ? xt : [`${ph}for (const ${Lt.loopName} of api.getPlayerIds()) {`, ...xt, `${ph}}`];
+                         CZ = null === yZ.loopName ? IZ : [`${Eb}for (const ${yZ.loopName} of api.getPlayerIds()) {`, ...IZ, `${Eb}}`];
```

#### 1621. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16800` → after: `L16758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16758) · [Before (L16800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16800)

```diff
-                         code: [`${St} = (${Lt.params.join(", ")}) => {`, ...nt, "}"].join("\n"),
+                         code: [`${sZ} = (${yZ.params.join(", ")}) => {`, ...CZ, "}"].join("\n"),
```

#### 1622. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16810` → after: `L16768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16768) · [Before (L16810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16810)

```diff
-                           return `step:${tt.from}>${tt.to}`;
+                           return `step:${ZZ.from}>${ZZ.to}`;
```

#### 1623. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16812` → after: `L16770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16770) · [Before (L16812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16812)

```diff
-                           return `deaths:${tt.category}:${null!==(rt=tt.death)&&void 0!==rt?rt:""}:${tt.square.x},${tt.square.z}`;
+                           return `deaths:${ZZ.category}:${null!==(fZ=ZZ.death)&&void 0!==fZ?fZ:""}:${ZZ.square.x},${ZZ.square.z}`;
```

#### 1624. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16814` → after: `L16772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16772) · [Before (L16814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16814)

```diff
-                           return `place:${tt.category}:${tt.square.x},${tt.square.z}`;
+                           return `place:${ZZ.category}:${ZZ.square.x},${ZZ.square.z}`;
```

#### 1625. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16818` → after: `L16776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16776) · [Before (L16818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16818)

```diff
-                           return `ladder:${tt.eventType}`;
+                           return `ladder:${ZZ.eventType}`;
```

#### 1626. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16829-L16830` → after: `L16787-L16788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16787-L16788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16787-L16788) · [Before (L16829-L16830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16829-L16830)

```diff
-                           } = tt, kt = ` ${rt.toLowerCase().replace(/(\d)\.(?=\d)/g,"$1d").replace(/[^a-z0-9]+/g," ")} `;
-                           return [`minute ${Bt}`, `${Bt} minute`, `${Bt} minutes`, `${Bt} min`, ...1 === Bt ? ["first minute"] : []].some((tt => kt.includes(` ${tt} `)))
+                           } = ZZ, aZ = ` ${fZ.toLowerCase().replace(/(\d)\.(?=\d)/g,"$1d").replace(/[^a-z0-9]+/g," ")} `;
+                           return [`minute ${QZ}`, `${QZ} minute`, `${QZ} minutes`, `${QZ} min`, ...1 === QZ ? ["first minute"] : []].some((ZZ => aZ.includes(` ${ZZ} `)))
```

#### 1627. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16847` → after: `L16805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16805) · [Before (L16847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16847)

```diff
-                     const uh = (0, qN.D)((() => Promise.all([Bt.e(117).then((() => Bt.t(8027, 17))), Bt.e(116).then((() => Bt.t(8024, 17)))]).then((tt => {
+                     const kb = (0, TG.A)((() => Promise.all([QZ.e(117).then((() => QZ.t(8323, 17))), QZ.e(116).then((() => QZ.t(8321, 17)))]).then((ZZ => {
```

#### 1628. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16860` → after: `L16818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16818) · [Before (L16860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16860)

```diff
-                       Jh = (0, qN.D)((() => Bt.e(119).then((() => Bt(8054))).then((tt => function(tt) {
+                       Vb = (0, TG.A)((() => QZ.e(119).then((() => QZ(8347))).then((ZZ => function(ZZ) {
```

#### 1629. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16894` → after: `L16852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16852) · [Before (L16894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16894)

```diff
-                       return /^-?\d+$/.test(Bt) ? `${tt.slice(0,rt)} ${Bt}` : /\d/.test(Bt) ? Bt : tt
+                       return /^-?\d+$/.test(QZ) ? `${ZZ.slice(0,fZ)} ${QZ}` : /\d/.test(QZ) ? QZ : ZZ
```

#### 1630. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16910` → after: `L16868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16868) · [Before (L16910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16910)

```diff
-                       for (const Nt of (0, zN.d)(tt, qh, (0, zN.l)("\\w.,"))) {
+                       for (const GZ of (0, RG.h)(ZZ, Yb, (0, RG.k)("\\w.,"))) {
```

#### 1631. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16918` → after: `L16876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16876) · [Before (L16918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16918)

```diff
-                           if ((null !== (kt = null === Bt || void 0 === Bt ? void 0 : Bt.shares.get(gt)) && void 0 !== kt ? kt : []).some((tt => {
+                           if ((null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.shares.get(pZ)) && void 0 !== aZ ? aZ : []).some((ZZ => {
```

#### 1632. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16939` → after: `L16897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16897) · [Before (L16939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16939)

```diff
-                         return (0, zN.d)(Bt, new RegExp(`${(0,qN.i)(rt.toLowerCase())}(?![\\w])`), (0, zN.l)("\\w")).length > 0 || void 0 !== St && void 0 !== SO(tt, St)
+                         return (0, RG.h)(QZ, new RegExp(`${(0,TG.e)(fZ.toLowerCase())}(?![\\w])`), (0, RG.k)("\\w")).length > 0 || void 0 !== sZ && void 0 !== sA(ZZ, sZ)
```

#### 1633. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16946` → after: `L16904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16904) · [Before (L16946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16946)

```diff
-                       for (const Bt of tt.matchAll(new RegExp(`\\b([A-Za-z][\\w-]*)\\s+${rt}(?![\\w]|[.,]\\d)`, "g")))
+                       for (const QZ of ZZ.matchAll(new RegExp(`\\b([A-Za-z][\\w-]*)\\s+${fZ}(?![\\w]|[.,]\\d)`, "g")))
```

#### 1634. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16962` → after: `L16920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16920) · [Before (L16962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16962)

```diff
-                           return `don't reach ${rt}`;
+                           return `don't reach ${fZ}`;
```

#### 1635. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16964` → after: `L16922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16922) · [Before (L16964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16964)

```diff
-                           return `doesn't reach ${rt}`;
+                           return `doesn't reach ${fZ}`;
```

#### 1636. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16966` → after: `L16924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16924) · [Before (L16966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16966)

```diff
-                           return `didn't reach ${rt}`;
+                           return `didn't reach ${fZ}`;
```

#### 1637. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16968` → after: `L16926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16926) · [Before (L16968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16968)

```diff
-                           return `not reaching ${rt}`
+                           return `not reaching ${fZ}`
```

#### 1638. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16991` → after: `L16949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16949) · [Before (L16991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L16991)

```diff
-                         if (void 0 !== rt && !/^(?:of|in|at|to|and|the|from|reach|reached|past)$/i.test(rt)) return `${rt} ${Nt}`
+                         if (void 0 !== fZ && !/^(?:of|in|at|to|and|the|from|reach|reached|past)$/i.test(fZ)) return `${fZ} ${GZ}`
```

#### 1639. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17005` → after: `L16963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16963) · [Before (L17005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17005)

```diff
-                         return null !== tt && tt.events.length > 0 && !tt.events.some((tt => (0, Fd.k)(tt.eventType)))
+                         return null !== ZZ && ZZ.events.length > 0 && !ZZ.events.some((ZZ => (0, Hg.m)(ZZ.eventType)))
```

#### 1640. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17013` → after: `L16971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R16971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L16971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L16971) · [Before (L17013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17013)

```diff
-                       const Lt = tt.split("\n").map((tt => DY.test(tt) ? (gt = !gt, tt) : gt || /^\s*#/.test(tt) ? tt : function(tt, rt, Bt, kt, St) {
+                       const yZ = ZZ.split("\n").map((ZZ => vr.test(ZZ) ? (pZ = !pZ, ZZ) : pZ || /^\s*#/.test(ZZ) ? ZZ : function(ZZ, fZ, QZ, aZ, sZ) {
```

#### 1641. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17043` → after: `L17001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17001) · [Before (L17043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17043)

```diff
-                         markdown: 0 === Nt.length ? tt : Lt.join("\n"),
+                         markdown: 0 === GZ.length ? ZZ : yZ.join("\n"),
```

#### 1642. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17113` → after: `L17071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17071) · [Before (L17113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17113)

```diff
-                         Lt = [...rt.callbacks, ...null !== (kt = rt.functions) && void 0 !== kt ? kt : []].filter((tt => tt.name === gt)),
+                         yZ = [...fZ.callbacks, ...null !== (aZ = fZ.functions) && void 0 !== aZ ? aZ : []].filter((ZZ => ZZ.name === pZ)),
```

#### 1643. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17124` → after: `L17082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17082) · [Before (L17124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17124)

```diff
-                         if (void 0 !== (null !== (rt = Bt[1]) && void 0 !== rt ? rt : Bt[2])) return !0
+                         if (void 0 !== (null !== (fZ = QZ[1]) && void 0 !== fZ ? fZ : QZ[2])) return !0
```

#### 1644. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17132` → after: `L17090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17090) · [Before (L17132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17132)

```diff
-                       if (null === tt || null === rt || null === Bt || void 0 === Bt || tt.length > qN.w || "" === tt.trim()) return null;
+                       if (null === ZZ || null === fZ || null === QZ || void 0 === QZ || ZZ.length > TG.t || "" === ZZ.trim()) return null;
```

#### 1645. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17140` → after: `L17098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17098) · [Before (L17140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17140)

```diff
-                           Yt = [...(null === Bt ? Lt : Lt.filter((tt => tt.name.startsWith(`${Bt}.`)))).map((tt => {
+                           rZ = [...(null === QZ ? yZ : yZ.filter((ZZ => ZZ.name.startsWith(`${QZ}.`)))).map((ZZ => {
```

#### 1646. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17145` → after: `L17103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17103) · [Before (L17145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17145)

```diff
-                           })), ...[...null !== (St = kt.messages) && void 0 !== St ? St : [], ...null !== (Nt = kt.calls) && void 0 !== Nt ? Nt : []].flatMap((tt => {
+                           })), ...[...null !== (sZ = aZ.messages) && void 0 !== sZ ? sZ : [], ...null !== (GZ = aZ.calls) && void 0 !== GZ ? GZ : []].flatMap((ZZ => {
```

#### 1647. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17151` → after: `L17109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17109) · [Before (L17151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17151)

```diff
-                           Dt = new Map(Yt.map((tt => [`${tt.source}\n${tt.line}`, tt])));
+                           NZ = new Map(rZ.map((ZZ => [`${ZZ.source}\n${ZZ.line}`, ZZ])));
```

#### 1648. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17161` → after: `L17119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17119) · [Before (L17161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17161)

```diff
-                       }(tt, Lt[1], null !== (Yt = null === (Dt = XO.exec(rt)) || void 0 === Dt ? void 0 : Dt[1]) && void 0 !== Yt ? Yt : null, Bt);
+                       }(ZZ, yZ[1], null !== (rZ = null === (NZ = nA.exec(fZ)) || void 0 === NZ ? void 0 : NZ[1]) && void 0 !== rZ ? rZ : null, QZ);
```

#### 1649. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17167` → after: `L17125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17125) · [Before (L17167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17167)

```diff
-                       } = dt, Ut = [...Bt.callbacks, ...null !== (kt = Bt.functions) && void 0 !== kt ? kt : []].find((tt => tt.name === xt)), Mt = function(tt, rt, Bt) {
+                       } = gZ, KZ = [...QZ.callbacks, ...null !== (aZ = QZ.functions) && void 0 !== aZ ? aZ : []].find((ZZ => ZZ.name === IZ)), vZ = function(ZZ, fZ, QZ) {
```

#### 1650. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17170` → after: `L17128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17128) · [Before (L17170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17170)

```diff
-                           Nt = null !== St && (null !== (kt = St[1]) && void 0 !== kt ? kt : St[2]) === rt ? St[3] : tt;
+                           GZ = null !== sZ && (null !== (aZ = sZ[1]) && void 0 !== aZ ? aZ : sZ[2]) === fZ ? sZ[3] : ZZ;
```

#### 1651. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17176` → after: `L17134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17134) · [Before (L17176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17176)

```diff
-                                 gt = null !== (rt = null !== (Bt = null !== (kt = null !== (St = null === Nt || void 0 === Nt ? void 0 : Nt[1]) && void 0 !== St ? St : null === Nt || void 0 === Nt ? void 0 : Nt[2]) && void 0 !== kt ? kt : null === Nt || void 0 === Nt ? void 0 : N … [truncated]
+                                 pZ = null !== (fZ = null !== (QZ = null !== (aZ = null !== (sZ = null === GZ || void 0 === GZ ? void 0 : GZ[1]) && void 0 !== sZ ? sZ : null === GZ || void 0 === GZ ? void 0 : GZ[2]) && void 0 !== aZ ? aZ : null === GZ || void 0 === GZ ? void 0 : G … [truncated]
```

#### 1652. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17178` → after: `L17136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17136) · [Before (L17178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17178)

```diff
-                               return Lt.every((tt => /^[A-Za-z_$][\w$]*$/.test(tt))) ? Lt : null
+                               return yZ.every((ZZ => /^[A-Za-z_$][\w$]*$/.test(ZZ))) ? yZ : null
```

#### 1653. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17185` → after: `L17143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17143) · [Before (L17185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17185)

```diff
-                       }(tt, xt, null === Ut || void 0 === Ut ? void 0 : Ut.params), it = new Set([...nt.next, ...[...null !== (St = Bt.messages) && void 0 !== St ? St : [], ...null !== (Nt = Bt.calls) && void 0 !== Nt ? Nt : []].flatMap((tt => {
+                       }(ZZ, IZ, null === KZ || void 0 === KZ ? void 0 : KZ.params), uZ = new Set([...CZ.next, ...[...null !== (sZ = QZ.messages) && void 0 !== sZ ? sZ : [], ...null !== (GZ = QZ.calls) && void 0 !== GZ ? GZ : []].flatMap((ZZ => {
```

#### 1654. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17197` → after: `L17155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17155) · [Before (L17197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17197)

```diff
-                           return !!iO.has(tt) || [...rt.events, ...null !== (Bt = rt.messages) && void 0 !== Bt ? Bt : [], ...null !== (kt = rt.calls) && void 0 !== kt ? kt : []].some((rt => {
+                           return !!uA.has(ZZ) || [...fZ.events, ...null !== (QZ = fZ.messages) && void 0 !== QZ ? QZ : [], ...null !== (aZ = fZ.calls) && void 0 !== aZ ? aZ : []].some((fZ => {
```

#### 1655. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17201` → after: `L17159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17159) · [Before (L17201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17201)

```diff
-                             return (0, ax.l)(Bt).some((rt => iO.has(rt[0]) && rt.slice(1).includes(tt)))
+                             return (0, PI.g)(QZ).some((fZ => uA.has(fZ[0]) && fZ.slice(1).includes(ZZ)))
```

#### 1656. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17218-L17219` → after: `L17176-L17177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17176-L17177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17176-L17177) · [Before (L17218-L17219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17218-L17219)

```diff
-                       const kt = new RegExp(`["'\`]${(0,qN.i)(rt)}["'\`](?!\\s*[!=]=)`, "i"),
-                         St = (0, zN.d)(tt, kt, (0, zN.h)(/(?:[!=]=\s*|\bcase\s+)$/i))[0];
+                       const aZ = new RegExp(`["'\`]${(0,TG.e)(fZ)}["'\`](?!\\s*[!=]=)`, "i"),
+                         sZ = (0, RG.h)(ZZ, aZ, (0, RG.j)(/(?:[!=]=\s*|\bcase\s+)$/i))[0];
```

#### 1657. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17221-L17223` → after: `L17179-L17181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17179-L17181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17179-L17181) · [Before (L17221-L17223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17221-L17223)

```diff
-                       const Nt = `${tt.slice(0,St.index)}${tt.slice(St.index+St[0].length)}`,
-                         gt = new RegExp(`${(0,qN.i)(Bt)}(?![\\w$])`, "g");
-                       return mO.test((0, zN.q)(Nt, gt, zN.m, (() => " ")))
+                       const GZ = `${ZZ.slice(0,sZ.index)}${ZZ.slice(sZ.index+sZ[0].length)}`,
+                         pZ = new RegExp(`${(0,TG.e)(QZ)}(?![\\w$])`, "g");
+                       return MA.test((0, RG.s)(GZ, pZ, RG.o, (() => " ")))
```

#### 1658. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17228` → after: `L17186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17186) · [Before (L17228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17228)

```diff
-                       const Bt = `${(0,qN.i)(rt)}(?![\\w$])`,
+                       const QZ = `${(0,TG.e)(fZ)}(?![\\w$])`,
```

#### 1659. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17230-L17233` → after: `L17188-L17191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17188-L17191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17188-L17191) · [Before (L17230-L17233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17230-L17233)

```diff
-                         St = new RegExp(`(?:(?:^|[^\\w$.])(?:y|posY|playerY)\\b|\\.y\\b)\\s*<=?\\s*${Bt}`),
-                         Nt = new RegExp(`\\[\\s*1\\s*\\]\\s*<=?\\s*${Bt}`),
-                         gt = new RegExp(`(?:^|[^\\w$.])${Bt}\\s*>=?\\s*(?:(?:[\\w$.]*\\.)?(?!(?:args|argv|arguments|parts|words)\\[)[\\w$]*\\[\\s*1\\s*\\]|[\\w$.]*\\.y\\b|(?:y|posY|playerY)\\b)`);
-                       return St.test(kt) || gt.test(kt) || (0, zN.d)(kt, Nt, (0, zN.h)(pO)).length > 0
+                         sZ = new RegExp(`(?:(?:^|[^\\w$.])(?:y|posY|playerY)\\b|\\.y\\b)\\s*<=?\\s*${QZ}`),
+                         GZ = new RegExp(`\\[\\s*1\\s*\\]\\s*<=?\\s*${QZ}`),
+                         pZ = new RegExp(`(?:^|[^\\w$.])${QZ}\\s*>=?\\s*(?:(?:[\\w$.]*\\.)?(?!(?:args|argv|arguments|parts|words)\\[)[\\w$]*\\[\\s*1\\s*\\]|[\\w$.]*\\.y\\b|(?:y|posY|playerY)\\b)`);
+                       return sZ.test(aZ) || pZ.test(aZ) || (0, RG.h)(aZ, GZ, (0, RG.j)(EA)).length > 0
```

#### 1660. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17250` → after: `L17208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17208) · [Before (L17250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17250)

```diff
-                         gt.set(dt.name, (null !== (Lt = gt.get(dt.name)) && void 0 !== Lt ? Lt : new Set).add(dt.value));
+                         pZ.set(gZ.name, (null !== (yZ = pZ.get(gZ.name)) && void 0 !== yZ ? yZ : new Set).add(gZ.value));
```

#### 1661. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17270` → after: `L17228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17228) · [Before (L17270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17270)

```diff
-                         }, ` is ${rt.value}) `],
+                         }, ` is ${fZ.value}) `],
```

#### 1662. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17272` → after: `L17230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17230) · [Before (L17272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17272)

```diff
-                         gt = null === Nt ? [`${kt.trimEnd()} (your `] : [`${kt.slice(0,Nt.index)}; your `];
+                         pZ = null === GZ ? [`${aZ.trimEnd()} (your `] : [`${aZ.slice(0,GZ.index)}; your `];
```

#### 1663. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17284-L17285` → after: `L17242-L17243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17242-L17243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17242-L17243) · [Before (L17284-L17285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17284-L17285)

```diff
-                         kt = "" === tt.category ? "" : ` in ${tt.category}`;
-                       return `Last week, ${rt} of every 100 \`${tt.death}\` events${kt} happened at ${xf(Bt)} (height y ${Bt.y})`
+                         aZ = "" === ZZ.category ? "" : ` in ${ZZ.category}`;
+                       return `Last week, ${fZ} of every 100 \`${ZZ.death}\` events${aZ} happened at ${Nz(QZ)} (height y ${QZ.y})`
```

#### 1664. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17301` → after: `L17259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17259) · [Before (L17301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17301)

```diff
-                       const Bt = (0, qN.J)(tt).split(" ").map(oO);
+                       const QZ = (0, TG.G)(ZZ).split(" ").map(TA);
```

#### 1665. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17303-L17304` → after: `L17261-L17262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17261-L17262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17261-L17262) · [Before (L17303-L17304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17303-L17304)

```diff
-                       const kt = new Set(rt.events.flatMap((rt => rt.eventType === tt ? rt.where.split(";").map(ax.h) : [])));
-                       for (const Nt of null !== (St = rt.calls) && void 0 !== St ? St : []) {
+                       const aZ = new Set(fZ.events.flatMap((fZ => fZ.eventType === ZZ ? fZ.where.split(";").map(PI.d) : [])));
+                       for (const GZ of null !== (sZ = fZ.calls) && void 0 !== sZ ? sZ : []) {
```

#### 1666. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17306` → after: `L17264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17264) · [Before (L17306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17306)

```diff
-                         if (Nt.strings.includes(zO) && void 0 !== Nt.line && kt.has((0, ax.h)(Nt.where)))
+                         if (GZ.strings.includes(OA) && void 0 !== GZ.line && aZ.has((0, PI.d)(GZ.where)))
```

#### 1667. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17309` → after: `L17267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17267) · [Before (L17309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17309)

```diff
-                             if (oO((0, qN.J)(rt)) === Bt[0]) return rt
+                             if (TA((0, TG.G)(fZ)) === QZ[0]) return fZ
```

#### 1668. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17317` → after: `L17275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17275) · [Before (L17317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17317)

```diff
-                       const Bt = (0, qN.J)(tt).split(" ").map(oO).filter((tt => tt.length >= HO));
+                       const QZ = (0, TG.G)(ZZ).split(" ").map(TA).filter((ZZ => ZZ.length >= mA));
```

#### 1669. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17319` → after: `L17277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17277) · [Before (L17319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17319)

```diff
-                         const rt = (0, qN.J)(tt).split(" ");
+                         const fZ = (0, TG.G)(ZZ).split(" ");
```

#### 1670. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17335` → after: `L17293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17293) · [Before (L17335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17335)

```diff
-                         } = tt, kt = "values" === Bt.kind ? Bt.values[0].name : "spot" === Bt.kind ? Bt.value : "", St = (0, qN.J)(`${tt.name} ${kt}`).split(" "), Nt = (0, qN.J)(tt.eventType).split(" ");
+                         } = ZZ, aZ = "values" === QZ.kind ? QZ.values[0].name : "spot" === QZ.kind ? QZ.value : "", sZ = (0, TG.G)(`${ZZ.name} ${aZ}`).split(" "), GZ = (0, TG.G)(ZZ.eventType).split(" ");
```

#### 1671. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17362-L17363` → after: `L17320-L17321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17320-L17321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17320-L17321) · [Before (L17362-L17363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17362-L17363)

```diff
-                           if ("count" === Bt.kind) return [`${(0,qN.m)(Bt.players)} ${rt("players did it so far")} `, kt];
-                           if ("values" === Bt.kind) return [`${(Bt.isFirstAndLast?Bt.values:Bt.values.slice(0,tj)).map((tt=>{let{name:Bt,players:kt}=tt;return`
+                           if ("count" === QZ.kind) return [`${(0,TG.g)(QZ.players)} ${fZ("players did it so far")} `, aZ];
+                           if ("values" === QZ.kind) return [`${(QZ.isFirstAndLast?QZ.values:QZ.values.slice(0,ZW)).map((ZZ=>{let{name:QZ,players:aZ}=ZZ;return`
```

#### 1672. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17367` → after: `L17325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17325) · [Before (L17367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17367)

```diff
-                               (0, qN.m)(kt)
+                               (0, TG.g)(aZ)
```

#### 1673. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17372` → after: `L17330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17330) · [Before (L17372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17372)

```diff
-                             `})).join(Bt.isFirstAndLast?" \u2026 ":", ")} (${rt("so far")}) `, kt
+                             `})).join(QZ.isFirstAndLast?" \u2026 ":", ")} (${fZ("so far")}) `, aZ
```

#### 1674. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17377` → after: `L17335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17335) · [Before (L17377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17377)

```diff
-                           label: [`${Bt("Your")} `, {
+                           label: [`${QZ("Your")} `, {
```

#### 1675. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17382` → after: `L17340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17340) · [Before (L17382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17382)

```diff
-                           label: [`${Bt("Your")} ${(0,qN.J)(kt.eventType)} ${Bt("leaderboard")} (`, {
+                           label: [`${QZ("Your")} ${(0,TG.G)(aZ.eventType)} ${QZ("leaderboard")} (`, {
```

#### 1676. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17392` → after: `L17350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17350) · [Before (L17392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17392)

```diff
-                         label: [`${Bt("Your")} `, {
+                         label: [`${QZ("Your")} `, {
```

#### 1677. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17394` → after: `L17352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17352) · [Before (L17394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17394)

```diff
-                         }, ` ${Bt("event")}`],
+                         }, ` ${QZ("event")}`],
```

#### 1678. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17397` → after: `L17355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17355) · [Before (L17397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17397)

```diff
-                       const gt = [`${Bt("Your")} ${(0,qN.J)(kt.eventType)} ${Bt("leaderboard")}`];
+                       const pZ = [`${QZ("Your")} ${(0,TG.G)(aZ.eventType)} ${QZ("leaderboard")}`];
```

#### 1679. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17403` → after: `L17361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17361) · [Before (L17403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17403)

```diff
-                           parts: [`${Bt("it counts your")} `, {
+                           parts: [`${QZ("it counts your")} `, {
```

#### 1680. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17405` → after: `L17363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17363) · [Before (L17405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17405)

```diff
-                           }, ` ${Bt("event, which")} ${tt} ${Bt("players sent since you started logging")} `, rt]
+                           }, ` ${QZ("event, which")} ${ZZ} ${QZ("players sent since you started logging")} `, fZ]
```

#### 1681. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17410` → after: `L17368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17368) · [Before (L17410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17410)

```diff
-                         parts: [`${Bt("its")} `, {
+                         parts: [`${QZ("its")} `, {
```

#### 1682. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17412` → after: `L17370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17370) · [Before (L17412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17412)

```diff
-                         }, ` ${Bt("event")}: `, ...Nt]
+                         }, ` ${QZ("event")}: `, ...GZ]
```

#### 1683. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17431` → after: `L17389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17389) · [Before (L17431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17431)

```diff
-                       return null !== (Bt = null === (kt = (0, zN.d)(tt, new RegExp(`${(0,qN.i)(rt)}(?![\\w$])`), zN.m)[0]) || void 0 === kt ? void 0 : kt.index) && void 0 !== Bt ? Bt : -1
+                       return null !== (QZ = null === (aZ = (0, RG.h)(ZZ, new RegExp(`${(0,TG.e)(fZ)}(?![\\w$])`), RG.o)[0]) || void 0 === aZ ? void 0 : aZ.index) && void 0 !== QZ ? QZ : -1
```

#### 1684. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17440` → after: `L17398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17398) · [Before (L17440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17440)

```diff
-                         Bt = /(?:s|x|ch|sh)$/.test(rt) ? `${rt}es` : /[^aeiou]y$/.test(rt) ? `${rt.slice(0,-1)}ies` : `${rt}s`;
+                         QZ = /(?:s|x|ch|sh)$/.test(fZ) ? `${fZ}es` : /[^aeiou]y$/.test(fZ) ? `${fZ.slice(0,-1)}ies` : `${fZ}s`;
```

#### 1685. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17447` → after: `L17405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17405) · [Before (L17447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17447)

```diff
-                       return Math.abs(kt - Bt) < 1e-9 && Bt > 0 ? kt : null
+                       return Math.abs(aZ - QZ) < 1e-9 && QZ > 0 ? aZ : null
```

#### 1686. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17452` → after: `L17410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17410) · [Before (L17452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17452)

```diff
-                       return Math.abs(Bt - tt) < 1e-9 ? String(Bt) : `about ${Bt}`
+                       return Math.abs(QZ - ZZ) < 1e-9 ? String(QZ) : `about ${QZ}`
```

#### 1687. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17482-L17483` → after: `L17440-L17441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17440-L17441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17440-L17441) · [Before (L17482-L17483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17482-L17483)

```diff
-                           const tt = (0, qN.z)(Nt.name),
-                             rt = new RegExp(`^\\s*([A-Za-z_$][\\w$]*(?:\\.[A-Za-z_$][\\w$]*)*)\\s*=\\s*${(0,qN.i)(Nt.name)}\\s*;?\\s*$`).exec(Nt.usedIn);
+                           const ZZ = (0, TG.w)(GZ.name),
+                             fZ = new RegExp(`^\\s*([A-Za-z_$][\\w$]*(?:\\.[A-Za-z_$][\\w$]*)*)\\s*=\\s*${(0,TG.e)(GZ.name)}\\s*;?\\s*$`).exec(GZ.usedIn);
```

#### 1688. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17485` → after: `L17443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17443) · [Before (L17485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17485)

```diff
-                           null !== rt && tt.some((tt => Sj.has(tt))) && Bt.set(rt[1], [...null !== (kt = Bt.get(rt[1])) && void 0 !== kt ? kt : [], Nt])
+                           null !== fZ && ZZ.some((ZZ => sW.has(ZZ))) && QZ.set(fZ[1], [...null !== (aZ = QZ.get(fZ[1])) && void 0 !== aZ ? aZ : [], GZ])
```

#### 1689. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17488` → after: `L17446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17446) · [Before (L17488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17488)

```diff
-                           const Bt = (0, qN.i)(Nt),
+                           const QZ = (0, TG.e)(GZ),
```

#### 1690. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17490-L17491` → after: `L17448-L17449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17448-L17449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17448-L17449) · [Before (L17490-L17491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17490-L17491)

```diff
-                               const rt = (0, qN.i)(tt.name);
-                               return tt !== gt && new RegExp(`${Uj}(?:${Bt}\\s*(?:<|>=)\\s*${rt}|${rt}\\s*(?:>|<=)\\s*${Bt})${Mj}`).test(tt.usedIn)
+                               const fZ = (0, TG.e)(ZZ.name);
+                               return ZZ !== pZ && new RegExp(`${KW}(?:${QZ}\\s*(?:<|>=)\\s*${fZ}|${fZ}\\s*(?:>|<=)\\s*${QZ})${vW}`).test(ZZ.usedIn)
```

#### 1691. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17495` → after: `L17453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17453) · [Before (L17495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17495)

```diff
-                           const Dt = (0, qN.z)(Yt.name),
+                           const NZ = (0, TG.w)(rZ.name),
```

#### 1692. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17497` → after: `L17455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17455) · [Before (L17497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17497)

```diff
-                             xt = [...(0, qN.z)(gt.name), ...(0, qN.z)(Nt)].find((tt => kj.has(tt)));
+                             IZ = [...(0, TG.w)(pZ.name), ...(0, TG.w)(GZ)].find((ZZ => aW.has(ZZ)));
```

#### 1693. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17501` → after: `L17459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17459) · [Before (L17501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17501)

```diff
-                             Mt = `${gt.usedIn}\n${Yt.usedIn}`,
+                             vZ = `${pZ.usedIn}\n${rZ.usedIn}`,
```

#### 1694. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17509` → after: `L17467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17467) · [Before (L17509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17509)

```diff
-                               return rt < 0 || Bt === kt ? null : `your ${nt} cost ${Yt.value} ${Ut}, so ${rt} ${Ut} would buy ${kt} instead of ${Bt}`
+                               return fZ < 0 || QZ === aZ ? null : `your ${CZ} cost ${rZ.value} ${KZ}, so ${fZ} ${KZ} would buy ${aZ} instead of ${QZ}`
```

#### 1695. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17518` → after: `L17476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17476) · [Before (L17518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17518)

```diff
-                               return Bt === kt ? null : `your ${gt.value} starting ${Ut} would buy ${kt} ${1===kt?dt.join(" "):nt} instead of ${Bt}`
+                               return QZ === aZ ? null : `your ${pZ.value} starting ${KZ} would buy ${aZ} ${1===aZ?gZ.join(" "):CZ} instead of ${QZ}`
```

#### 1696. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17527` → after: `L17485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17485) · [Before (L17527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17527)

```diff
-                           const St = (0, qN.z)(kt.name),
+                           const sZ = (0, TG.w)(aZ.name),
```

#### 1697. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17534` → after: `L17492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17492) · [Before (L17534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17534)

```diff
-                               return (0, qN.z)(tt.name).join(" ") === Lt && (null === (rt = (0, QD.l)(tt.name)) || void 0 === rt ? void 0 : rt.object) === (null === (Bt = (0, QD.l)(kt.name)) || void 0 === Bt ? void 0 : Bt.object)
+                               return (0, TG.w)(ZZ.name).join(" ") === yZ && (null === (fZ = (0, SN.o)(ZZ.name)) || void 0 === fZ ? void 0 : fZ.object) === (null === (QZ = (0, SN.o)(aZ.name)) || void 0 === QZ ? void 0 : QZ.object)
```

#### 1698. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17537-L17539` → after: `L17495-L17497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17495-L17497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17495-L17497) · [Before (L17537-L17539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17537-L17539)

```diff
-                             [dt, xt] = [(0, qN.i)(kt.name), void 0 === Dt ? "" : (0, qN.i)(Dt.name)],
-                             nt = new RegExp(`\\?\\s*(?:${dt}\\s*:\\s*${xt}|${xt}\\s*:\\s*${dt})${Mj}`),
-                             Ut = [kt.usedIn, null !== (Bt = null === Dt || void 0 === Dt ? void 0 : Dt.usedIn) && void 0 !== Bt ? Bt : ""].find((tt => nt.test(tt)));
+                             [gZ, IZ] = [(0, TG.e)(aZ.name), void 0 === NZ ? "" : (0, TG.e)(NZ.name)],
+                             CZ = new RegExp(`\\?\\s*(?:${gZ}\\s*:\\s*${IZ}|${IZ}\\s*:\\s*${gZ})${vW}`),
+                             KZ = [aZ.usedIn, null !== (QZ = null === NZ || void 0 === NZ ? void 0 : NZ.usedIn) && void 0 !== QZ ? QZ : ""].find((ZZ => CZ.test(ZZ)));
```

#### 1699. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17542` → after: `L17500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17500) · [Before (L17542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17542)

```diff
-                             it = 0 === Mt.length || Mt.length > 2 ? "it" : `the ${Mt.join(" ")}`,
+                             uZ = 0 === vZ.length || vZ.length > 2 ? "it" : `the ${vZ.join(" ")}`,
```

#### 1700. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17547` → after: `L17505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17505) · [Before (L17547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17547)

```diff
-                               return `${it} would be ${tt} ${Nt} s out of every ${Dt} s, instead of ${St} s out of ${Yt} s`
+                               return `${uZ} would be ${ZZ} ${GZ} s out of every ${NZ} s, instead of ${sZ} s out of ${rZ} s`
```

#### 1701. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17566` → after: `L17524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17524) · [Before (L17566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17566)

```diff
-                           const tt = null === (kt = (0, QD.l)(Nt.name)) || void 0 === kt ? void 0 : kt.object;
+                           const ZZ = null === (aZ = (0, SN.o)(GZ.name)) || void 0 === aZ ? void 0 : aZ.object;
```

#### 1702. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17568` → after: `L17526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17526) · [Before (L17568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17568)

```diff
-                           void 0 !== tt && Bt.set(tt, [...null !== (St = Bt.get(tt)) && void 0 !== St ? St : [], Nt])
+                           void 0 !== ZZ && QZ.set(ZZ, [...null !== (sZ = QZ.get(ZZ)) && void 0 !== sZ ? sZ : [], GZ])
```

#### 1703. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17571` → after: `L17529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17529) · [Before (L17571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17571)

```diff
-                           const tt = gt.filter((tt => (0, qN.z)(tt.name).some((tt => gj.has(tt))) && new RegExp(`applyHealthChange\\([^,]+,\\s*-\\s*${(0,qN.i)(tt.name)}\\s*[,)]`).test(tt.usedIn))),
+                           const ZZ = pZ.filter((ZZ => (0, TG.w)(ZZ.name).some((ZZ => pW.has(ZZ))) && new RegExp(`applyHealthChange\\([^,]+,\\s*-\\s*${(0,TG.e)(ZZ.name)}\\s*[,)]`).test(ZZ.usedIn))),
```

#### 1704. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17573-L17574` → after: `L17531-L17532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17531-L17532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17531-L17532) · [Before (L17573-L17574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17573-L17574)

```diff
-                               const rt = (0, qN.z)(tt.name);
-                               return null !== Qj(rt) && rt.some((tt => Lj.has(tt))) && new RegExp(`${Uj}now\\s*-\\s*(?:[\\w$]+\\.)*last\\w*\\s*<\\s*${(0,qN.i)(tt.name)}${Mj}`, "i").test(tt.usedIn)
+                               const fZ = (0, TG.w)(ZZ.name);
+                               return null !== JW(fZ) && fZ.some((ZZ => yW.has(ZZ))) && new RegExp(`${KW}now\\s*-\\s*(?:[\\w$]+\\.)*last\\w*\\s*<\\s*${(0,TG.e)(ZZ.name)}${vW}`, "i").test(ZZ.usedIn)
```

#### 1705. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17578-L17579` → after: `L17536-L17537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17536-L17537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17536-L17537) · [Before (L17578-L17579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17578-L17579)

```diff
-                           const Lt = (0, qN.z)(Nt).filter((tt => !xj.has(tt))),
-                             Yt = Lt.length > 0 ? Lt : (0, qN.z)(kt.name).filter((tt => !gj.has(tt) && !xj.has(tt)));
+                           const yZ = (0, TG.w)(GZ).filter((ZZ => !IW.has(ZZ))),
+                             rZ = yZ.length > 0 ? yZ : (0, TG.w)(aZ.name).filter((ZZ => !pW.has(ZZ) && !IW.has(ZZ)));
```

#### 1706. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17581` → after: `L17539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17539) · [Before (L17581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17581)

```diff
-                           const Dt = "ms" === Qj((0, qN.z)(St.name)),
+                           const NZ = "ms" === JW((0, TG.w)(sZ.name)),
```

#### 1707. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17583` → after: `L17541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17541) · [Before (L17583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17583)

```diff
-                             xt = `${kt.usedIn}\n${St.usedIn}`;
+                             IZ = `${aZ.usedIn}\n${sZ.usedIn}`;
```

#### 1708. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17592` → after: `L17550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17550) · [Before (L17592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17592)

```diff
-                               return null === kt ? null : `${null===dt?`one shot every ${Bt} s`:`each ${dt} can shoot once every ${Bt} s`}, so that's ${kt[1]} damage a second instead of ${kt[0]}`
+                               return null === aZ ? null : `${null===gZ?`one shot every ${QZ} s`:`each ${gZ} can shoot once every ${QZ} s`}, so that's ${aZ[1]} damage a second instead of ${aZ[0]}`
```

#### 1709. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17602-L17603` → after: `L17560-L17561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17560-L17561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17560-L17561) · [Before (L17602-L17603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17602-L17603)

```diff
-                                 gt = null === dt ? "that's" : `each ${dt} would do`;
-                               return null === Nt ? null : `at ${kt.value} damage a shot, ${gt} ${Nt[1]} damage a second instead of ${Nt[0]}`
+                                 pZ = null === gZ ? "that's" : `each ${gZ} would do`;
+                               return null === GZ ? null : `at ${aZ.value} damage a shot, ${pZ} ${GZ[1]} damage a second instead of ${GZ[0]}`
```

#### 1710. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17613` → after: `L17571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17571) · [Before (L17613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17613)

```diff
-                           St.set(tt, (null !== (Nt = St.get(tt)) && void 0 !== Nt ? Nt : 0) + 1)
+                           sZ.set(ZZ, (null !== (GZ = sZ.get(ZZ)) && void 0 !== GZ ? GZ : 0) + 1)
```

#### 1711. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17620` → after: `L17578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17578) · [Before (L17620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17620)

```diff
-                         const tt = (0, QD.B)(Lt.name, gt);
+                         const ZZ = (0, SN.C)(yZ.name, pZ);
```

#### 1712. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17631` → after: `L17589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17589) · [Before (L17631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17631)

```diff
-                         Bt = -1 === rt ? Bt : rt + kt.length
+                         QZ = -1 === fZ ? QZ : fZ + aZ.length
```

#### 1713. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17638` → after: `L17596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17596) · [Before (L17638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17638)

```diff
-                       const St = Math.max(rt, null !== (Bt = null === (kt = hj.exec(tt)) || void 0 === kt ? void 0 : kt[0].length) && void 0 !== Bt ? Bt : 0),
+                       const sZ = Math.max(fZ, null !== (QZ = null === (aZ = bW.exec(ZZ)) || void 0 === aZ ? void 0 : aZ[0].length) && void 0 !== QZ ? QZ : 0),
```

#### 1714. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17672-L17674` → after: `L17630-L17632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17630-L17632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17630-L17632) · [Before (L17672-L17674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17672-L17674)

```diff
-                         gt = (tt, rt) => !St.has(`${tt.constant.name} ${tt.to}`) && tt.from === tt.constant.value && function(tt, rt) {
-                           const Bt = Qj((0, qN.z)(tt.constant.name));
-                           return (0, zN.d)(rt.slice(tt.start, tt.end), yj, zN.m).every((tt => {
+                         pZ = (ZZ, fZ) => !sZ.has(`${ZZ.constant.name} ${ZZ.to}`) && ZZ.from === ZZ.constant.value && function(ZZ, fZ) {
+                           const QZ = JW((0, TG.w)(ZZ.constant.name));
+                           return (0, RG.h)(fZ.slice(ZZ.start, ZZ.end), XW, RG.o).every((ZZ => {
```

#### 1715. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17680` → after: `L17638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17638) · [Before (L17680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17680)

```diff
-                           St.add(`${tt.constant.name} ${tt.to}`);
+                           sZ.add(`${ZZ.constant.name} ${ZZ.to}`);
```

#### 1716. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17684` → after: `L17642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17642) · [Before (L17684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17684)

```diff
-                               const Nt = null !== (kt = null === (St = hj.exec(tt)) || void 0 === St ? void 0 : St[0].length) && void 0 !== kt ? kt : 0,
+                               const GZ = null !== (aZ = null === (sZ = bW.exec(ZZ)) || void 0 === sZ ? void 0 : sZ[0].length) && void 0 !== aZ ? aZ : 0,
```

#### 1717. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17690` → after: `L17648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17648) · [Before (L17690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17690)

```diff
-                                 Yt = [rt - Lt >= Pj ? Lt : Nt, Nt].map((tt => Math.max(tt, rt - cj)));
+                                 rZ = [fZ - yZ >= SW ? yZ : GZ, GZ].map((ZZ => Math.max(ZZ, fZ - LW)));
```

#### 1718. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17729` → after: `L17687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17687) · [Before (L17729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17729)

```diff
-                               [Dt, dt] = null !== Nt && void 0 !== Nt ? Nt : [tt, kt],
+                               [NZ, gZ] = null !== GZ && void 0 !== GZ ? GZ : [ZZ, aZ],
```

#### 1719. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17735` → after: `L17693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17693) · [Before (L17735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17735)

```diff
-                                 Nt = null !== kt && void 0 !== kt ? kt : nt ? xt[0] : void 0;
+                                 GZ = null !== aZ && void 0 !== aZ ? aZ : CZ ? IZ[0] : void 0;
```

#### 1720. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17812` → after: `L17770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17770) · [Before (L17812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17812)

```diff
-                         Bt.push(tt.slice(kt, gt.index + (null !== (St = null === (Nt = gt[1]) || void 0 === Nt ? void 0 : Nt.length) && void 0 !== St ? St : 0))), kt = gt.index + gt[0].length
+                         QZ.push(ZZ.slice(aZ, pZ.index + (null !== (sZ = null === (GZ = pZ[1]) || void 0 === GZ ? void 0 : GZ.length) && void 0 !== sZ ? sZ : 0))), aZ = pZ.index + pZ[0].length
```

#### 1721. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17827` → after: `L17785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17785) · [Before (L17827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17827)

```diff
-                         return rt.startsWith("*") ? tt * Bt : tt / Bt
+                         return fZ.startsWith("*") ? ZZ * QZ : ZZ / QZ
```

#### 1722. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17860` → after: `L17818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17818) · [Before (L17860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17860)

```diff
-                       UP = Object.keys(DP).map((tt => `[${tt[0]}${tt[0].toUpperCase()}]${tt.slice(1)}`)).join("|");
+                       KS = Object.keys(NS).map((ZZ => `[${ZZ[0]}${ZZ[0].toUpperCase()}]${ZZ.slice(1)}`)).join("|");
```

#### 1723. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17874` → after: `L17832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17832) · [Before (L17874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17874)

```diff
-                                 return (0, qN.i)(rt)
+                                 return (0, TG.e)(fZ)
```

#### 1724. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17876` → after: `L17834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17834) · [Before (L17876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17876)

```diff
-                               Bt = `(${rt.join("|")})(?![\\w$])(?:(?![.!?;]\\s)[^\\d\\n]){0,40}?\\bto\\s+[*_\`]*(\\d[\\d,_]*(?:\\.\\d+)?)[*_\`]*\\s+(${UP})\\b`;
+                               QZ = `(${fZ.join("|")})(?![\\w$])(?:(?![.!?;]\\s)[^\\d\\n]){0,40}?\\bto\\s+[*_\`]*(\\d[\\d,_]*(?:\\.\\d+)?)[*_\`]*\\s+(${KS})\\b`;
```

#### 1725. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17881` → after: `L17839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17839) · [Before (L17881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17881)

```diff
-                       for (const St of null === kt ? [] : (0, zN.d)(tt, kt, zN.m)) {
+                       for (const sZ of null === aZ ? [] : (0, RG.h)(ZZ, aZ, RG.o)) {
```

#### 1726. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17913` → after: `L17871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17871) · [Before (L17913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17913)

```diff
-                       const kt = null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.messages) && void 0 !== Bt ? Bt : [];
+                       const aZ = null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.messages) && void 0 !== QZ ? QZ : [];
```

#### 1727. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17916` → after: `L17874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17874) · [Before (L17916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17916)

```diff
-                         const rt = NP(null !== (St = gt[1]) && void 0 !== St ? St : gt[2]),
+                         const fZ = GS(null !== (sZ = pZ[1]) && void 0 !== sZ ? sZ : pZ[2]),
```

#### 1728. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17924-L17925` → after: `L17882-L17883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17882-L17883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17882-L17883) · [Before (L17924-L17925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17924-L17925)

```diff
-                         if (void 0 !== Bt) return `message:${NP(Bt.text)}`;
-                         if (/^\s*(?:message|text)\b/i.test(tt.slice(gt.index + gt[0].length))) return `message:${rt}`
+                         if (void 0 !== QZ) return `message:${GS(QZ.text)}`;
+                         if (/^\s*(?:message|text)\b/i.test(ZZ.slice(pZ.index + pZ[0].length))) return `message:${fZ}`
```

#### 1729. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17934` → after: `L17892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17892) · [Before (L17934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17934)

```diff
-                       return 1 === Nt.length ? `message:${NP(Nt[0].text)}` : "message:welcome"
+                       return 1 === GZ.length ? `message:${GS(GZ[0].text)}` : "message:welcome"
```

#### 1730. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17939-L17940` → after: `L17897-L17898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17897-L17898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17897-L17898) · [Before (L17939-L17940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17939-L17940)

```diff
-                       const Bt = `(?:(?!(?:${fP})\\b)[\\w'-]+:?\\s+){0,4}?`;
-                       return new RegExp(`(?:${lj.source})\\s+${Bt}[\`*_]*${rt.replace(/[.$]/g,"\\$&")}(?![\\w$])`, "i").test(tt)
+                       const QZ = `(?:(?!(?:${zS})\\b)[\\w'-]+:?\\s+){0,4}?`;
+                       return new RegExp(`(?:${FW.source})\\s+${QZ}[\`*_]*${fZ.replace(/[.$]/g,"\\$&")}(?![\\w$])`, "i").test(ZZ)
```

#### 1731. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17948` → after: `L17906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17906) · [Before (L17948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17948)

```diff
-                           null === rt && Nt.has(tt) || Nt.set(tt, null !== (Bt = null !== rt && void 0 !== rt ? rt : Nt.get(tt)) && void 0 !== Bt ? Bt : null)
+                           null === fZ && GZ.has(ZZ) || GZ.set(ZZ, null !== (QZ = null !== fZ && void 0 !== fZ ? fZ : GZ.get(ZZ)) && void 0 !== QZ ? QZ : null)
```

#### 1732. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17954` → after: `L17912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17912) · [Before (L17954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17954)

```diff
-                           Lt(`constant:${rt.constant.name}`, null === tt ? null : rt.to * tt)
+                           yZ(`constant:${fZ.constant.name}`, null === ZZ ? null : fZ.to * ZZ)
```

#### 1733. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17956` → after: `L17914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17914) · [Before (L17956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17956)

```diff
-                         for (const [rt, Bt] of St) KP(dt, rt) && Lt(`constant:${Bt.name}`, null);
+                         for (const [fZ, QZ] of sZ) hS(gZ, fZ) && yZ(`constant:${QZ.name}`, null);
```

#### 1734. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L17966-L17968` → after: `L17924-L17926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17924-L17926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L17924-L17926) · [Before (L17966-L17968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L17966-L17968)

```diff
-                           Yt = void 0 === St || Bt[1].includes(".") || null === (Dt = (0, QD.l)(St.name)) || void 0 === Dt ? void 0 : Dt.object,
-                           xt = void 0 === Yt || `${tt}\n${rt}`.includes(Yt.split(".").pop());
-                         void 0 !== St && null !== Lt && St.value !== Lt && xt && (Nt.set(`constant:${St.name}`, Lt), gt.add(`constant:${St.name}`))
+                           rZ = void 0 === sZ || QZ[1].includes(".") || null === (NZ = (0, SN.o)(sZ.name)) || void 0 === NZ ? void 0 : NZ.object,
+                           IZ = void 0 === rZ || `${ZZ}\n${fZ}`.includes(rZ.split(".").pop());
+                         void 0 !== sZ && null !== yZ && sZ.value !== yZ && IZ && (GZ.set(`constant:${sZ.name}`, yZ), pZ.add(`constant:${sZ.name}`))
```

#### 1735. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18058` → after: `L18016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18016) · [Before (L18058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18058)

```diff
-                           for (const St of tt) DY.test(St) ? kt = !kt : kt ? Bt.push(St) : rt.push(St);
+                           for (const sZ of ZZ) vr.test(sZ) ? aZ = !aZ : aZ ? QZ.push(sZ) : fZ.push(sZ);
```

#### 1736. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18093` → after: `L18051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18051) · [Before (L18093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18093)

```diff
-                     const cP = new RegExp(`^(\\s*\\(\\s*)(\\d[\\d,]*(?:\\.\\d+)?)(?=\\s*(?:ms|${UP})\\s*\\))`);
+                     const LS = new RegExp(`^(\\s*\\(\\s*)(\\d[\\d,]*(?:\\.\\d+)?)(?=\\s*(?:ms|${KS})\\s*\\))`);
```

#### 1737. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18105` → after: `L18063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18063) · [Before (L18105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18105)

```diff
-                           xt = tt.slice(0, Lt.end) + (-1 === dt ? Dt : Dt.slice(0, dt));
+                           IZ = ZZ.slice(0, yZ.end) + (-1 === gZ ? NZ : NZ.slice(0, gZ));
```

#### 1738. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18128` → after: `L18086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18086) · [Before (L18128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18128)

```diff
-                         key: `constant:${rt}`,
+                         key: `constant:${fZ}`,
```

#### 1739. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18131` → after: `L18089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18089) · [Before (L18131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18131)

```diff
-                       }), Nt = `${Nt.slice(0,Lt.at)}${Lt.text}${Nt.slice(Lt.at+Lt.length)}`;
+                       }), GZ = `${GZ.slice(0,yZ.at)}${yZ.text}${GZ.slice(yZ.at+yZ.length)}`;
```

#### 1740. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18143` → after: `L18101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18101) · [Before (L18143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18143)

```diff
-                         return Bt = St ? !Bt : Bt, Nt ? tt : rt(tt, kt)
+                         return QZ = sZ ? !QZ : QZ, GZ ? ZZ : fZ(ZZ, aZ)
```

#### 1741. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18161` → after: `L18119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18119) · [Before (L18161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18161)

```diff
-                             kt.set(Nt, (null !== (St = kt.get(Nt)) && void 0 !== St ? St : 0) + 1)
+                             aZ.set(GZ, (null !== (sZ = aZ.get(GZ)) && void 0 !== sZ ? sZ : 0) + 1)
```

#### 1742. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18176` → after: `L18134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18134) · [Before (L18176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18176)

```diff
-                             const Lt = (0, QD.B)(Nt, Bt);
+                             const yZ = (0, SN.C)(GZ, QZ);
```

#### 1743. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18199-L18200` → after: `L18157-L18158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18157-L18158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18157-L18158) · [Before (L18199-L18200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18199-L18200)

```diff
-                             dt = Lt.startsWith("constant:") && null !== (kt = null === (St = Bt.get(Lt.slice(9))) || void 0 === St ? void 0 : St.value) && void 0 !== kt ? kt : null;
-                           return Dt !== tt && (Dt.hasCode || !tt.hasCode) && !yP(Yt, null !== (Nt = Dt.keys.get(Lt)) && void 0 !== Nt ? Nt : null, dt)
+                             gZ = yZ.startsWith("constant:") && null !== (aZ = null === (sZ = QZ.get(yZ.slice(9))) || void 0 === sZ ? void 0 : sZ.value) && void 0 !== aZ ? aZ : null;
+                           return NZ !== ZZ && (NZ.hasCode || !ZZ.hasCode) && !XS(rZ, null !== (GZ = NZ.keys.get(yZ)) && void 0 !== GZ ? GZ : null, gZ)
```

#### 1744. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18212-L18214` → after: `L18170-L18172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18170-L18172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18170-L18172) · [Before (L18212-L18214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18212-L18214)

```diff
-                             const tt = null !== (Nt = Ut.keys.get(nt)) && void 0 !== Nt ? Nt : null,
-                               rt = nt.startsWith("constant:") && null !== (gt = null === (Lt = Bt.get(nt.slice(9))) || void 0 === Lt ? void 0 : Lt.value) && void 0 !== gt ? gt : null,
-                               Mt = Ut.codeKeys.has(nt) ? Ut : St.find((Bt => {
+                             const ZZ = null !== (GZ = KZ.keys.get(CZ)) && void 0 !== GZ ? GZ : null,
+                               fZ = CZ.startsWith("constant:") && null !== (pZ = null === (yZ = QZ.get(CZ.slice(9))) || void 0 === yZ ? void 0 : yZ.value) && void 0 !== pZ ? pZ : null,
+                               vZ = KZ.codeKeys.has(CZ) ? KZ : sZ.find((QZ => {
```

#### 1745. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18216` → after: `L18174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18174) · [Before (L18216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18216)

```diff
-                                 return Bt.codeKeys.has(nt) && !yP(null !== (kt = Bt.keys.get(nt)) && void 0 !== kt ? kt : null, tt, rt)
+                                 return QZ.codeKeys.has(CZ) && !XS(null !== (aZ = QZ.keys.get(CZ)) && void 0 !== aZ ? aZ : null, ZZ, fZ)
```

#### 1746. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18218` → after: `L18176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18176) · [Before (L18218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18218)

```diff
-                               it = null !== (Yt = null !== (Dt = null !== (dt = null === Mt || void 0 === Mt ? void 0 : Mt.keys.get(nt)) && void 0 !== dt ? dt : Ut.keys.get(nt)) && void 0 !== Dt ? Dt : null === (xt = St.find((tt => {
+                               uZ = null !== (rZ = null !== (NZ = null !== (gZ = null === vZ || void 0 === vZ ? void 0 : vZ.keys.get(CZ)) && void 0 !== gZ ? gZ : KZ.keys.get(CZ)) && void 0 !== NZ ? NZ : null === (IZ = sZ.find((ZZ => {
```

#### 1747. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18220-L18221` → after: `L18178-L18179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18178-L18179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18178-L18179) · [Before (L18220-L18221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18220-L18221)

```diff
-                                 return null !== (null !== (rt = tt.keys.get(nt)) && void 0 !== rt ? rt : null)
-                               }))) || void 0 === xt ? void 0 : xt.keys.get(nt)) && void 0 !== Yt ? Yt : null;
+                                 return null !== (null !== (fZ = ZZ.keys.get(CZ)) && void 0 !== fZ ? fZ : null)
+                               }))) || void 0 === IZ ? void 0 : IZ.keys.get(CZ)) && void 0 !== rZ ? rZ : null;
```

#### 1748. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18233` → after: `L18191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18191) · [Before (L18233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18233)

```diff
-                             const tt = `constant:${St}`,
+                             const ZZ = `constant:${sZ}`,
```

#### 1749. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18247` → after: `L18205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18205) · [Before (L18247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18247)

```diff
-                               return void 0 !== kt && Lt.has(kt) ? tt : dt(tt, kt)
+                               return void 0 !== aZ && yZ.has(aZ) ? ZZ : gZ(ZZ, aZ)
```

#### 1750. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18299` → after: `L18257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18257) · [Before (L18299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18299)

```diff
-                       const St = `${(0,qN.i)(tt)}(?![\\w$])`;
+                       const sZ = `${(0,TG.e)(ZZ)}(?![\\w$])`;
```

#### 1751. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18301-L18302` → after: `L18259-L18260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18259-L18260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18259-L18260) · [Before (L18301-L18302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18301-L18302)

```diff
-                       if (!oP(kt, lP) && new RegExp(`\\b\\w*(?:[Tt]ick|[Cc]ount|[Cc]ontador|[Tt]imer)\\w*\\s*>=?\\s*${St}`).test(rt)) return "wait";
-                       if (new RegExp(`applyHealthChange\\([^,()]+,\\s*-\\s*${St}\\s*,\\s*[\\w$.]*(?:owner|player|shooter|attacker|pid)\\b`, "i").test(rt)) return "playerDamage";
+                       if (!TS(aZ, FS) && new RegExp(`\\b\\w*(?:[Tt]ick|[Cc]ount|[Cc]ontador|[Tt]imer)\\w*\\s*>=?\\s*${sZ}`).test(fZ)) return "wait";
+                       if (new RegExp(`applyHealthChange\\([^,()]+,\\s*-\\s*${sZ}\\s*,\\s*[\\w$.]*(?:owner|player|shooter|attacker|pid)\\b`, "i").test(fZ)) return "playerDamage";
```

#### 1752. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18306` → after: `L18264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18264) · [Before (L18306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18306)

```diff
-                         if (oP((0, qN.E)(tt), AP)) return "enemyHealth";
+                         if (TS((0, TG.B)(ZZ), DS)) return "enemyHealth";
```

#### 1753. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18333-L18334` → after: `L18291-L18292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18291-L18292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18291-L18292) · [Before (L18333-L18334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18333-L18334)

```diff
-                     const IP = (0, zN.h)(/\b(?:boss(?:es)?|enem(?:y|ies)|mobs?|zombies?|monsters?) (?:\w+ ){0,2}$/i),
-                       GP = (0, zN.h)(/(?:enem(?:y|ies)|mobs?|zombies?|monsters?|bosses?|waves?) $/i),
+                     const xS = (0, RG.j)(/\b(?:boss(?:es)?|enem(?:y|ies)|mobs?|zombies?|monsters?) (?:\w+ ){0,2}$/i),
+                       wS = (0, RG.j)(/(?:enem(?:y|ies)|mobs?|zombies?|monsters?|bosses?|waves?) $/i),
```

#### 1754. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18336` → after: `L18294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18294) · [Before (L18336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18336)

```diff
-                         [/\b(?:more|extra|bigger|larger|wider|longer) (?:\w+ )?(?:time|room|margin|safety net|breathing room|window)\b(?! to see)/i, (0, zN.h)(/\b(?:on|active) (?:for )?$/i)]
+                         [/\b(?:more|extra|bigger|larger|wider|longer) (?:\w+ )?(?:time|room|margin|safety net|breathing room|window)\b(?! to see)/i, (0, RG.j)(/\b(?:on|active) (?:for )?$/i)]
```

#### 1755. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18357-L18358` → after: `L18315-L18316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18315-L18316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18315-L18316) · [Before (L18357-L18358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18357-L18358)

```diff
-                           bigger: [/\bbuy (?:\w+ ){0,3}(?:earlier|sooner|immediately|right away)\b/i, [/\bafford\b/i, (0, zN.h)(/\b(?:not|n't|cannot|never)\s(?:\w+\s)?$/i)],
-                             [/\bmore (?:coins|gold|money|cash|gems)\b/i, (0, zN.h)(/\b(?:earn|collect|gather|farm|grind|save|win|find|need|spend|get)(?:s|ing)? $/i)]
+                           bigger: [/\bbuy (?:\w+ ){0,3}(?:earlier|sooner|immediately|right away)\b/i, [/\bafford\b/i, (0, RG.j)(/\b(?:not|n't|cannot|never)\s(?:\w+\s)?$/i)],
+                             [/\bmore (?:coins|gold|money|cash|gems)\b/i, (0, RG.j)(/\b(?:earn|collect|gather|farm|grind|save|win|find|need|spend|get)(?:s|ing)? $/i)]
```

#### 1756. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18398` → after: `L18356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18356) · [Before (L18398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18398)

```diff
-                         const kt = tt instanceof RegExp ? tt.exec(rt) : null !== (Bt = (0, zN.d)(rt, tt[0], tt[1])[0]) && void 0 !== Bt ? Bt : null;
+                         const aZ = ZZ instanceof RegExp ? ZZ.exec(fZ) : null !== (QZ = (0, RG.h)(fZ, ZZ[0], ZZ[1])[0]) && void 0 !== QZ ? QZ : null;
```

#### 1757. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18433` → after: `L18391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18391) · [Before (L18433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18433)

```diff
-                         } = rt, Dt = rt.to > rt.from ? "bigger" : "smaller", dt = null !== (St = null === (Nt = Bt[kt + 1]) || void 0 === Nt ? void 0 : Nt.start) && void 0 !== St ? St : tt.length, xt = null !== (gt = null === (Lt = Bt[kt - 1]) || void 0 === Lt ? void 0 : Lt.end)  … [truncated]
+                         } = fZ, NZ = fZ.to > fZ.from ? "bigger" : "smaller", gZ = null !== (sZ = null === (GZ = QZ[aZ + 1]) || void 0 === GZ ? void 0 : GZ.start) && void 0 !== sZ ? sZ : ZZ.length, IZ = null !== (pZ = null === (yZ = QZ[aZ - 1]) || void 0 === yZ ? void 0 : yZ.end)  … [truncated]
```

#### 1758. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18438` → after: `L18396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18396) · [Before (L18438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18438)

```diff
-                           const St = Math.min((0, qN.U)(tt, rt.end), kt),
+                           const sZ = Math.min((0, TG.N)(ZZ, fZ.end), aZ),
```

#### 1759. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18446` → after: `L18404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18404) · [Before (L18446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18446)

```diff
-                             Dt = Math.min((0, qN.U)(tt, rt), kt), Yt.push(Dc(tt.slice(rt, Dt)))
+                             NZ = Math.min((0, TG.N)(ZZ, fZ), aZ), rZ.push(NL(ZZ.slice(fZ, NZ)))
```

#### 1760. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18454` → after: `L18412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18412) · [Before (L18454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18454)

```diff
-                             whole: `${null===nt?"":nt[1]} ${tt.slice(rt.end,Dt)}`
+                             whole: `${null===CZ?"":CZ[1]} ${ZZ.slice(fZ.end,NZ)}`
```

#### 1761. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18459` → after: `L18417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18417) · [Before (L18459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18459)

```diff
-                         }, nt), Kt = "bigger" === Yt.easier ? "smaller" : "bigger", Zt = dc([it, void 0 === Wt ? null : Nc(Wt, nt), null === ft || "both" === ft ? ft : "bigger" === ft ? Yt.easier : Kt]);
+                         }, CZ), hZ = "bigger" === rZ.easier ? "smaller" : "bigger", oZ = gL([uZ, void 0 === qZ ? null : GL(qZ, CZ), null === zZ || "both" === zZ ? zZ : "bigger" === zZ ? rZ.easier : hZ]);
```

#### 1762. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18492` → after: `L18450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18450) · [Before (L18492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18492)

```diff
-                         gt = `the ${null!==(kt=tt.hazard)&&void 0!==kt?kt:"hazard"}`,
+                         pZ = `the ${null!==(aZ=ZZ.hazard)&&void 0!==aZ?aZ:"hazard"}`,
```

#### 1763. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18496-L18497` → after: `L18454-L18455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18454-L18455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18454-L18455) · [Before (L18496-L18497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18496-L18497)

```diff
-                           hazardOn: St ? `keeps ${gt} on longer` : `turns ${gt} off sooner`,
-                           hazardOff: St ? `keeps ${gt} off longer` : `brings ${gt} back sooner`,
+                           hazardOn: sZ ? `keeps ${pZ} on longer` : `turns ${pZ} off sooner`,
+                           hazardOff: sZ ? `keeps ${pZ} off longer` : `brings ${pZ} back sooner`,
```

#### 1764. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18500-L18509` → after: `L18458-L18467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18458-L18467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18458-L18467) · [Before (L18500-L18509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18500-L18509)

```diff
-                           often: `makes it happen ${Nt} often`,
-                           cost: `costs ${Nt}`,
-                           need: `means players need ${Nt}`,
-                           start: `gives players ${Nt} to start with`,
-                           health: `gives ${Nt} health`,
-                           enemyHealth: `gives enemies ${Nt} health`,
-                           playerDamage: `does ${Nt} damage`,
-                           damage: `does ${Nt} damage`,
-                           minPlayers: `needs ${St?"more":"fewer"} players before a round starts`,
-                           perTick: `does ${Nt} each tick`
+                           often: `makes it happen ${GZ} often`,
+                           cost: `costs ${GZ}`,
+                           need: `means players need ${GZ}`,
+                           start: `gives players ${GZ} to start with`,
+                           health: `gives ${GZ} health`,
+                           enemyHealth: `gives enemies ${GZ} health`,
+                           playerDamage: `does ${GZ} damage`,
+                           damage: `does ${GZ} damage`,
+                           minPlayers: `needs ${sZ?"more":"fewer"} players before a round starts`,
+                           perTick: `does ${GZ} each tick`
```

#### 1765. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18511` → after: `L18469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18469) · [Before (L18511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18511)

```diff
-                       return `a ${"caughtSooner"===tt.kind||"caughtLater"===tt.kind?St?"higher":"lower":Bt} \`${rt}\` ${Lt[tt.kind]}`
+                       return `a ${"caughtSooner"===ZZ.kind||"caughtLater"===ZZ.kind?sZ?"higher":"lower":QZ} \`${fZ}\` ${yZ[ZZ.kind]}`
```

#### 1766. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18585` → after: `L18543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18543) · [Before (L18585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18585)

```diff
-                               return rt = kt ? !rt : rt, Nt
+                               return fZ = aZ ? !fZ : fZ, GZ
```

#### 1767. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18638` → after: `L18596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18596) · [Before (L18638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18638)

```diff
-                             Yt.push(void 0 === tt ? rt : rt.replace(/^\d+/, String(tt)))
+                             rZ.push(void 0 === ZZ ? fZ : fZ.replace(/^\d+/, String(ZZ)))
```

#### 1768. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18659` → after: `L18617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18617) · [Before (L18659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18659)

```diff
-                       return tt.slice(tt.slice(0, rt.start).search(/[^.!?\n]*$/), (0, qN.U)(tt, rt.end))
+                       return ZZ.slice(ZZ.slice(0, fZ.start).search(/[^.!?\n]*$/), (0, TG.N)(ZZ, fZ.end))
```

#### 1769. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18664` → after: `L18622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18622) · [Before (L18664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18664)

```diff
-                       return new Set(null !== (rt = tt.toLowerCase().match(/[a-z]{4,}/g)) && void 0 !== rt ? rt : [])
+                       return new Set(null !== (fZ = ZZ.toLowerCase().match(/[a-z]{4,}/g)) && void 0 !== fZ ? fZ : [])
```

#### 1770. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18689` → after: `L18647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18647) · [Before (L18689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18689)

```diff
-                         xt = null !== (kt = tt.goal) && void 0 !== kt ? kt : tt.helped,
+                         IZ = null !== (aZ = ZZ.goal) && void 0 !== aZ ? aZ : ZZ.helped,
```

#### 1771. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18720-L18721` → after: `L18678-L18679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18678-L18679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18678-L18679) · [Before (L18720-L18721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18720-L18721)

```diff
-                         kt = (0, qN.i)(rt).replace(/([a-z]) (?=\d)/i, "$1s? ").replace(/ /g, "\\s+");
-                       return new RegExp(`(?:^|[^\\w-])${kt}(?![\\w-]|\\.\\d)`, "i").test(Bt)
+                         aZ = (0, TG.e)(fZ).replace(/([a-z]) (?=\d)/i, "$1s? ").replace(/ /g, "\\s+");
+                       return new RegExp(`(?:^|[^\\w-])${aZ}(?![\\w-]|\\.\\d)`, "i").test(QZ)
```

#### 1772. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18732-L18734` → after: `L18690-L18692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18690-L18692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18690-L18692) · [Before (L18732-L18734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18732-L18734)

```diff
-                           return null !== (kt = (/^-?\d+$/.test(St.value) && /^-?\d+$/.test(Nt.value) ? (0, qN.E)(St.type).filter((tt => tt.length >= hc && !/\d/.test(tt))).map((tt => ({
-                             from: `${tt} ${St.value}`,
-                             to: `${tt} ${Nt.value}`
+                           return null !== (aZ = (/^-?\d+$/.test(sZ.value) && /^-?\d+$/.test(GZ.value) ? (0, TG.B)(sZ.type).filter((ZZ => ZZ.length >= bL && !/\d/.test(ZZ))).map((ZZ => ({
+                             from: `${ZZ} ${sZ.value}`,
+                             to: `${ZZ} ${GZ.value}`
```

#### 1773. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18738` → after: `L18696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18696) · [Before (L18738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18738)

```diff
-                           }] : []).find((tt => jc(Bt, tt.from) || jc(Bt, tt.to)))) && void 0 !== kt ? kt : null
+                           }] : []).find((ZZ => WL(QZ, ZZ.from) || WL(QZ, ZZ.to)))) && void 0 !== aZ ? aZ : null
```

#### 1774. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18740` → after: `L18698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18698) · [Before (L18740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18740)

```diff
-                         St = (rt, Bt) => void 0 !== Bt ? Bt : tt.isCode ? {
+                         sZ = (fZ, QZ) => void 0 !== QZ ? QZ : ZZ.isCode ? {
```

#### 1775. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18743` → after: `L18701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18701) · [Before (L18743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18743)

```diff
-                         Nt = tt.isEstimate ? `${rt("about")} ${wc(tt.weekly)}` : Math.round(tt.weekly).toLocaleString("en-US"),
+                         GZ = ZZ.isEstimate ? `${fZ("about")} ${cL(ZZ.weekly)}` : Math.round(ZZ.weekly).toLocaleString("en-US"),
```

#### 1776. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18745-L18746` → after: `L18703-L18704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18703-L18704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18703-L18704) · [Before (L18745-L18746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18745-L18746)

```diff
-                         Lt = tt.isEstimate ? tt.isCode ? ` (${gt} ${rt("on Event Flow")})` : ` (${gt} ${rt("all time")})` : "";
-                       return [`${rt("If it works")}: ${rt("about")} ${wc(tt.more)} ${rt("more players a week reach")} `, St(tt.to, null === kt || void 0 === kt ? void 0 : kt.to), `${tt.isOrLater?` ${rt("or a later one")}`:""}, ${rt("of")} ${Nt} ${rt("at")} `, St(tt.from, null === … [truncated]
+                         yZ = ZZ.isEstimate ? ZZ.isCode ? ` (${pZ} ${fZ("on Event Flow")})` : ` (${pZ} ${fZ("all time")})` : "";
+                       return [`${fZ("If it works")}: ${fZ("about")} ${cL(ZZ.more)} ${fZ("more players a week reach")} `, sZ(ZZ.to, null === aZ || void 0 === aZ ? void 0 : aZ.to), `${ZZ.isOrLater?` ${fZ("or a later one")}`:""}, ${fZ("of")} ${GZ} ${fZ("at")} `, sZ(ZZ.from, null === … [truncated]
```

#### 1777. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18752` → after: `L18710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18710) · [Before (L18752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18752)

```diff
-                       return `${tt}|${function(tt){let rt=2166136261;for(let Bt=0;Bt<tt.length;Bt++)rt^=tt.charCodeAt(Bt),rt=Math.imul(rt,16777619);return(rt>>>0).toString(16).padStart(8,"0")}(rt)}`
+                       return `${ZZ}|${function(ZZ){let fZ=2166136261;for(let QZ=0;QZ<ZZ.length;QZ++)fZ^=ZZ.charCodeAt(QZ),fZ=Math.imul(fZ,16777619);return(fZ>>>0).toString(16).padStart(8,"0")}(fZ)}`
```

#### 1778. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18761-L18762` → after: `L18719-L18720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18719-L18720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18719-L18720) · [Before (L18761-L18762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18761-L18762)

```diff
-                       const tt = eL.i.getItem(cc);
-                       return "object" === typeof tt && null !== tt ? tt : {}
+                       const ZZ = wy.j.getItem(LL);
+                       return "object" === typeof ZZ && null !== ZZ ? ZZ : {}
```

#### 1779. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18773` → after: `L18731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18731) · [Before (L18773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18773)

```diff
-                       eL.i.setItem(cc, function(tt, rt, Bt, kt) {
+                       wy.j.setItem(LL, function(ZZ, fZ, QZ, aZ) {
```

#### 1780. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18802` → after: `L18760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18760) · [Before (L18802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18802)

```diff
-                       return ` ${tt.toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()} `
+                       return ` ${ZZ.toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()} `
```

#### 1781. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18808-L18809` → after: `L18766-L18767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18766-L18767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18766-L18767) · [Before (L18808-L18809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18808-L18809)

```diff
-                         const St = lc((null !== (rt = null !== (Bt = null !== (kt = tt[1]) && void 0 !== kt ? kt : tt[2]) && void 0 !== Bt ? Bt : tt[3]) && void 0 !== rt ? rt : "").replace(/\$\{[^}]*\}/g, " ")).trim().split(" ").slice(0, Jc).join(" ");
-                         return /\p{L}{2}/u.test(St) && St.length >= Ac ? [` ${St} `] : []
+                         const sZ = FL((null !== (fZ = null !== (QZ = null !== (aZ = ZZ[1]) && void 0 !== aZ ? aZ : ZZ[2]) && void 0 !== QZ ? QZ : ZZ[3]) && void 0 !== fZ ? fZ : "").replace(/\$\{[^}]*\}/g, " ")).trim().split(" ").slice(0, VL).join(" ");
+                         return /\p{L}{2}/u.test(sZ) && sZ.length >= DL ? [` ${sZ} `] : []
```

#### 1782. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18822` → after: `L18780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18780) · [Before (L18822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18822)

```diff
-                           return [...null !== (Bt = rt.messages) && void 0 !== Bt ? Bt : [], ...null !== (kt = rt.calls) && void 0 !== kt ? kt : []].some((rt => void 0 !== rt.at && rt.at.source === tt.source && rt.at.line === tt.line))
+                           return [...null !== (QZ = fZ.messages) && void 0 !== QZ ? QZ : [], ...null !== (aZ = fZ.calls) && void 0 !== aZ ? aZ : []].some((fZ => void 0 !== fZ.at && fZ.at.source === ZZ.source && fZ.at.line === ZZ.line))
```

#### 1783. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18833` → after: `L18791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18791) · [Before (L18833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18833)

```diff
-                         if ((0, zN.d)(St, new RegExp(String.raw`${Bt.replace(/\$/g,"\\$")}(?![\w$])`, "i"), (0, zN.l)("\\w$")).length > 0) return !0;
+                         if ((0, RG.h)(sZ, new RegExp(String.raw`${QZ.replace(/\$/g,"\\$")}(?![\w$])`, "i"), (0, RG.k)("\\w$")).length > 0) return !0;
```

#### 1784. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18838-L18839` → after: `L18796-L18797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18796-L18797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18796-L18797) · [Before (L18838-L18839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18838-L18839)

```diff
-                         return (null !== (Bt = rt.messages) && void 0 !== Bt ? Bt : []).some((rt => void 0 !== rt.at && rt.at.source === tt.source && rt.at.line === tt.line))
-                       }(tt.at, Bt)) ? tt : {
+                         return (null !== (QZ = fZ.messages) && void 0 !== QZ ? QZ : []).some((fZ => void 0 !== fZ.at && fZ.at.source === ZZ.source && fZ.at.line === ZZ.line))
+                       }(ZZ.at, QZ)) ? ZZ : {
```

#### 1785. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18848` → after: `L18806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18806) · [Before (L18848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18848)

```diff
-                       return rt.test(tt) ? tt.replace(rt, ((tt, rt, Bt) => `${"R"===rt?"A":"a"}fter the line ${Bt}, add `)) : tt.replace(/\b(r)eplace the line\s+(`[^`]+`)/i, ((tt, rt, Bt) => `${"R"===rt?"A":"a"}dd it after the line ${Bt}`))
+                       return fZ.test(ZZ) ? ZZ.replace(fZ, ((ZZ, fZ, QZ) => `${"R"===fZ?"A":"a"}fter the line ${QZ}, add `)) : ZZ.replace(/\b(r)eplace the line\s+(`[^`]+`)/i, ((ZZ, fZ, QZ) => `${"R"===fZ?"A":"a"}dd it after the line ${QZ}`))
```

#### 1786. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18922` → after: `L18880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18880) · [Before (L18922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18922)

```diff
-                       for (const Bt of (0, zN.d)(tt, rb, Bb))
+                       for (const QZ of (0, RG.h)(ZZ, fe, Qe))
```

#### 1787. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18931` → after: `L18889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18889) · [Before (L18931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18931)

```diff
-                       return "" === rt || /^\s*[.,;:!?)\u2014*_]/.test(rt) ? tt.trimEnd() + rt.trimStart() : `${tt.trimEnd()} ${rt.trimStart()}`
+                       return "" === fZ || /^\s*[.,;:!?)\u2014*_]/.test(fZ) ? ZZ.trimEnd() + fZ.trimStart() : `${ZZ.trimEnd()} ${fZ.trimStart()}`
```

#### 1788. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18942` → after: `L18900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18900) · [Before (L18942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18942)

```diff
-                           Yt = null !== (Bt = null !== (kt = null !== (St = Sb(rt, Lt)) && void 0 !== St ? St : Yb(rt, Lt)) && void 0 !== kt ? kt : gb(rt, Lt, gt)) && void 0 !== Bt ? Bt : Lb(rt, Lt, gt);
+                           rZ = null !== (QZ = null !== (aZ = null !== (sZ = se(fZ, yZ)) && void 0 !== sZ ? sZ : re(fZ, yZ)) && void 0 !== aZ ? aZ : pe(fZ, yZ, pZ)) && void 0 !== QZ ? QZ : ye(fZ, yZ, pZ);
```

#### 1789. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18950` → after: `L18908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18908) · [Before (L18950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18950)

```diff
-                         rt = Db(0 === xt.length ? Dt : `${Dt.trimEnd()} ${xt.join(" ")}`, dt)
+                         fZ = Ne(0 === IZ.length ? NZ : `${NZ.trimEnd()} ${IZ.join(" ")}`, gZ)
```

#### 1790. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18960` → after: `L18918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18918) · [Before (L18960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18960)

```diff
-                       const Bt = (0, mi.z)(tt).find((tt => "paragraph" === tt.kind || "list" === tt.kind && tt.items.length > 0)),
+                       const QZ = (0, eu.A)(ZZ).find((ZZ => "paragraph" === ZZ.kind || "list" === ZZ.kind && ZZ.items.length > 0)),
```

#### 1791. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18964-L18966` → after: `L18922-L18924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18922-L18924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18922-L18924) · [Before (L18964-L18966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18964-L18966)

```diff
-                         Nt = null === St ? kt : kt.slice(0, St.index + 1),
-                         gt = null !== (rt = Ub.exec(Nt)) && void 0 !== rt ? rt : Ub.exec(kt.slice(Nt.length)),
-                         Lt = db(Nt.replace(Mb, "").replace(new RegExp(`\\s*${Ub.source}`, "g"), "").trim()),
+                         GZ = null === sZ ? aZ : aZ.slice(0, sZ.index + 1),
+                         pZ = null !== (fZ = Ke.exec(GZ)) && void 0 !== fZ ? fZ : Ke.exec(aZ.slice(GZ.length)),
+                         yZ = ge(GZ.replace(ve, "").replace(new RegExp(`\\s*${Ke.source}`, "g"), "").trim()),
```

#### 1792. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L18968-L18969` → after: `L18926-L18927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18926-L18927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18926-L18927) · [Before (L18968-L18969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L18968-L18969)

```diff
-                         Dt = null === gt ? Lt : `${Lt.slice(0,Lt.length-Yt.length)} ${gt[0]}${Yt}`;
-                       return `${Dt.charAt(0).toUpperCase()}${Dt.slice(1)}`
+                         NZ = null === pZ ? yZ : `${yZ.slice(0,yZ.length-rZ.length)} ${pZ[0]}${rZ}`;
+                       return `${NZ.charAt(0).toUpperCase()}${NZ.slice(1)}`
```

#### 1793. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19016` → after: `L18974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18974) · [Before (L19016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19016)

```diff
-                         return null !== (rt = tt[1]) && void 0 !== rt ? rt : tt[2]
+                         return null !== (fZ = ZZ[1]) && void 0 !== fZ ? fZ : ZZ[2]
```

#### 1794. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19019` → after: `L18977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18977) · [Before (L19019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19019)

```diff
-                         return (0, zN.d)(tt, Zb, (tt => !tt[0].startsWith("#") || !(0, zN.b)(tt, "\\w#"))).map((tt => tt[1].toLowerCase()))
+                         return (0, RG.h)(ZZ, oe, (ZZ => !ZZ[0].startsWith("#") || !(0, RG.e)(ZZ, "\\w#"))).map((ZZ => ZZ[1].toLowerCase()))
```

#### 1795. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19023` → after: `L18981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18981) · [Before (L19023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19023)

```diff
-                       return kt.every((tt => rt.includes(tt) || Nt.includes(`"${tt.toLowerCase()}"`))) && St.every((tt => Nt.includes(`"${tt}"`) || Nt.includes(`'${tt}'`)))
+                       return aZ.every((ZZ => fZ.includes(ZZ) || GZ.includes(`"${ZZ.toLowerCase()}"`))) && sZ.every((ZZ => GZ.includes(`"${ZZ}"`) || GZ.includes(`'${ZZ}'`)))
```

#### 1796. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19032` → after: `L18990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R18990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L18990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L18990) · [Before (L19032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19032)

```diff
-                       return `${Ob.test(Bt)?Bt:`${Bt}.`} ${rt.trimStart()}`
+                       return `${Ae.test(QZ)?QZ:`${QZ}.`} ${fZ.trimStart()}`
```

#### 1797. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19062-L19063` → after: `L19020-L19021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19020-L19021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19020-L19021) · [Before (L19062-L19063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19062-L19063)

```diff
-                           xEnd: void 0 === tt[2] ? rt : Number(tt[2]),
-                           zEnd: void 0 === tt[4] ? Bt : Number(tt[4]),
+                           xEnd: void 0 === ZZ[2] ? fZ : Number(ZZ[2]),
+                           zEnd: void 0 === ZZ[4] ? QZ : Number(ZZ[4]),
```

#### 1798. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19098` → after: `L19056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19056) · [Before (L19098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19098)

```diff
-                         return JSON.stringify([tt[1], null !== (rt = tt[2]) && void 0 !== rt ? rt : null])
+                         return JSON.stringify([ZZ[1], null !== (fZ = ZZ[2]) && void 0 !== fZ ? fZ : null])
```

#### 1799. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19104` → after: `L19062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19062) · [Before (L19104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19104)

```diff
-                       } = ob(Nt), Dt = (null !== (Bt = rt.heatmapEvents) && void 0 !== Bt ? Bt : []).filter((tt => tt.eventTypes.includes(Lt) && (null === gt || tt.gameCategory === gt)));
+                       } = Te(GZ), NZ = (null !== (QZ = fZ.heatmapEvents) && void 0 !== QZ ? QZ : []).filter((ZZ => ZZ.eventTypes.includes(yZ) && (null === pZ || ZZ.gameCategory === pZ)));
```

#### 1800. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19111` → after: `L19069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19069) · [Before (L19111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19111)

```diff
-                       return null === Yt || (null === (kt = tg(dt, rt.loggedValues)) || void 0 === kt ? void 0 : kt.eventValue) === Yt ? dt : null
+                       return null === rZ || (null === (aZ = ap(gZ, fZ.loggedValues)) || void 0 === aZ ? void 0 : aZ.eventValue) === rZ ? gZ : null
```

#### 1801. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19170` → after: `L19128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19128) · [Before (L19170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19170)

```diff
-                         markdown: 0 === Nt.length ? tt : gt,
+                         markdown: 0 === GZ.length ? ZZ : pZ,
```

#### 1802. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19178` → after: `L19136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19136) · [Before (L19178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19178)

```diff
-                         dt = null !== (Nt = null === (gt = ab.exec(Dt)) || void 0 === gt ? void 0 : gt[0]) && void 0 !== Nt ? Nt : "",
+                         gZ = null !== (GZ = null === (pZ = te.exec(NZ)) || void 0 === pZ ? void 0 : pZ[0]) && void 0 !== GZ ? GZ : "",
```

#### 1803. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19181` → after: `L19139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19139) · [Before (L19181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19181)

```diff
-                         Ut = void 0 === (null === nt || void 0 === nt ? void 0 : nt[1]) ? "" : null !== (Lt = null === (Yt = /^\s*\)/.exec(xt.slice(nt[0].length))) || void 0 === Yt ? void 0 : Yt[0]) && void 0 !== Lt ? Lt : null,
+                         KZ = void 0 === (null === CZ || void 0 === CZ ? void 0 : CZ[1]) ? "" : null !== (yZ = null === (rZ = /^\s*\)/.exec(IZ.slice(CZ[0].length))) || void 0 === rZ ? void 0 : rZ[0]) && void 0 !== yZ ? yZ : null,
```

#### 1804. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19202` → after: `L19160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19160) · [Before (L19202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19202)

```diff
-                       const Zt = "" !== ft.category && St ? ` in ${ft.category}` : "",
+                       const oZ = "" !== zZ.category && sZ ? ` in ${zZ.category}` : "",
```

#### 1805. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19204` → after: `L19162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19162) · [Before (L19204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19204)

```diff
-                         Qt = `where ${Kt.share}% of \`${ft.event}\` events${Zt} happen${Xt?" nearby":""}`,
+                         JZ = `where ${hZ.share}% of \`${zZ.event}\` events${oZ} happen${nZ?" nearby":""}`,
```

#### 1806. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19209` → after: `L19167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19167) · [Before (L19209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19209)

```diff
-                         } = Mt, Bt = dt.length + Mt.length, kt = `${wt}${tt?` (${Qt})`:`, ${Qt}`}${!tt&&!Tb.test(Dt.slice(Bt))?",":""}`;
+                         } = vZ, QZ = gZ.length + vZ.length, aZ = `${cZ}${ZZ?` (${JZ})`:`, ${JZ}`}${!ZZ&&!Ue.test(NZ.slice(QZ))?",":""}`;
```

#### 1807. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19225` → after: `L19183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19183) · [Before (L19225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19225)

```diff
-                         to: `${wt}, ${Qt}${ht?",":""}`,
+                         to: `${cZ}, ${JZ}${bZ?",":""}`,
```

#### 1808. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19244` → after: `L19202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19202) · [Before (L19244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19244)

```diff
-                         return Nt ? tt : `${tt.slice(0,gt)} [[Heatmap]]${tt.slice(gt)}`
+                         return GZ ? ZZ : `${ZZ.slice(0,pZ)} [[Heatmap]]${ZZ.slice(pZ)}`
```

#### 1809. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19259` → after: `L19217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19217) · [Before (L19259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19259)

```diff
-                       return `${tt.slice(0,St)} [[Heatmap]]${tt.slice(St)}`
+                       return `${ZZ.slice(0,sZ)} [[Heatmap]]${ZZ.slice(sZ)}`
```

#### 1810. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19287` → after: `L19245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19245) · [Before (L19287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19287)

```diff
-                               selection: null !== Yt && void 0 !== Yt ? Yt : Hb(Ng(Nt, gt), rt)
+                               selection: null !== rZ && void 0 !== rZ ? rZ : me(rp(GZ, pZ), fZ)
```

#### 1811. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19308` → after: `L19266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19266) · [Before (L19308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19308)

```diff
-                       const rt = (0, qN.n)(tt, Bm + 1),
+                       const fZ = (0, TG.i)(ZZ, QM + 1),
```

#### 1812. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19314` → after: `L19272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19272) · [Before (L19314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19314)

```diff
-                             null !== rt ? "\\" === St ? kt++ : St === rt && (rt = null) : '"' === St || "'" === St || "`" === St ? rt = St : " " === St && (Bt = kt)
+                             null !== fZ ? "\\" === sZ ? aZ++ : sZ === fZ && (fZ = null) : '"' === sZ || "'" === sZ || "`" === sZ ? fZ = sZ : " " === sZ && (QZ = aZ)
```

#### 1813. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19318-L19319` → after: `L19276-L19277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19276-L19277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19276-L19277) · [Before (L19318-L19319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19318-L19319)

```diff
-                         kt = Bt >= km ? Bt : rt.lastIndexOf(" ");
-                       return `${(kt>=km?rt.slice(0,kt):(0,qN.n)(rt,Bm)).trimEnd()}\u2026`
+                         aZ = QZ >= aM ? QZ : fZ.lastIndexOf(" ");
+                       return `${(aZ>=aM?fZ.slice(0,aZ):(0,TG.i)(fZ,QM)).trimEnd()}\u2026`
```

#### 1814. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19354` → after: `L19312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19312) · [Before (L19354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19354)

```diff
-                       return void 0 !== kt ? kt.flatMap((tt => null === tt ? [] : [tt])) : Object.hasOwn(fY.t, tt) ? [...fY.t[tt]] : []
+                       return void 0 !== aZ ? aZ.flatMap((ZZ => null === ZZ ? [] : [ZZ])) : Object.hasOwn(cr.w, ZZ) ? [...cr.w[ZZ]] : []
```

#### 1815. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19376` → after: `L19334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19334) · [Before (L19376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19376)

```diff
-                             of [...tt.callbacks, ...null !== (Bt = tt.functions) && void 0 !== Bt ? Bt : []]) {
+                             of [...ZZ.callbacks, ...null !== (QZ = ZZ.functions) && void 0 !== QZ ? QZ : []]) {
```

#### 1816. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19378` → after: `L19336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19336) · [Before (L19378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19378)

```diff
-                             for (const tt of [...null !== kt && void 0 !== kt ? kt : [], ...null !== St && void 0 !== St ? St : []]) null !== tt && /id$|^p$|player/i.test(tt) && rt.add(tt)
+                             for (const ZZ of [...null !== aZ && void 0 !== aZ ? aZ : [], ...null !== sZ && void 0 !== sZ ? sZ : []]) null !== ZZ && /id$|^p$|player/i.test(ZZ) && fZ.add(ZZ)
```

#### 1817. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19387` → after: `L19345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19345) · [Before (L19387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19387)

```diff
-                             const kt = new RegExp(`^${(0,qN.f)(rt)}\\s*\\[\\s*([A-Za-z_$][\\w$]*)\\s*\\](\\s*\\.\\s*[A-Za-z_$][\\w$]*)?`).exec(tt.slice(Lt));
+                             const aZ = new RegExp(`^${(0,TG.d)(fZ)}\\s*\\[\\s*([A-Za-z_$][\\w$]*)\\s*\\](\\s*\\.\\s*[A-Za-z_$][\\w$]*)?`).exec(ZZ.slice(yZ));
```

#### 1818. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19389` → after: `L19347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19347) · [Before (L19389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19389)

```diff
-                             const Yt = null !== (Nt = null === (gt = kt[2]) || void 0 === gt ? void 0 : gt.replace(/[\s.]/g, "")) && void 0 !== Nt ? Nt : "";
+                             const rZ = null !== (GZ = null === (pZ = aZ[2]) || void 0 === pZ ? void 0 : pZ.replace(/[\s.]/g, "")) && void 0 !== GZ ? GZ : "";
```

#### 1819. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19396` → after: `L19354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19354) · [Before (L19396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19396)

```diff
-                       const gt = new Set(null !== (kt = Bt.declaredNames) && void 0 !== kt ? kt : []),
+                       const pZ = new Set(null !== (aZ = QZ.declaredNames) && void 0 !== aZ ? aZ : []),
```

#### 1820. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19412` → after: `L19370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19370) · [Before (L19412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19412)

```diff
-                           })), ...(null !== (rt = tt.messages) && void 0 !== rt ? rt : []).map((tt => {
+                           })), ...(null !== (fZ = ZZ.messages) && void 0 !== fZ ? fZ : []).map((ZZ => {
```

#### 1821. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19417` → after: `L19375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19375) · [Before (L19417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19417)

```diff
-                           })), ...(null !== (Bt = tt.calls) && void 0 !== Bt ? Bt : []).map((tt => {
+                           })), ...(null !== (QZ = ZZ.calls) && void 0 !== QZ ? QZ : []).map((ZZ => {
```

#### 1822. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19422` → after: `L19380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19380) · [Before (L19422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19422)

```diff
-                           })), ...[...tt.callbacks, ...null !== (kt = tt.functions) && void 0 !== kt ? kt : []].flatMap((tt => {
+                           })), ...[...ZZ.callbacks, ...null !== (aZ = ZZ.functions) && void 0 !== aZ ? aZ : []].flatMap((ZZ => {
```

#### 1823. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19429` → after: `L19387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19387) · [Before (L19429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19429)

```diff
-                         for (const rt of (0, zN.d)(xt, Dm, zN.m)) {
+                         for (const fZ of (0, RG.h)(IZ, NM, RG.o)) {
```

#### 1824. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19433-L19434` → after: `L19391-L19392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19391-L19392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19391-L19392) · [Before (L19433-L19434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19433-L19434)

```diff
-                           const dt = null !== (Yt = Lt.get(Bt)) && void 0 !== Yt ? Yt : new Set;
-                           dt.add(null !== (Dt = null === Nt || void 0 === Nt ? void 0 : Nt.replace(/[\s.]/g, "")) && void 0 !== Dt ? Dt : ""), Lt.set(Bt, dt)
+                           const gZ = null !== (rZ = yZ.get(QZ)) && void 0 !== rZ ? rZ : new Set;
+                           gZ.add(null !== (NZ = null === GZ || void 0 === GZ ? void 0 : GZ.replace(/[\s.]/g, "")) && void 0 !== NZ ? NZ : ""), yZ.set(QZ, gZ)
```

#### 1825. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19449-L19450` → after: `L19407-L19408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19407-L19408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19407-L19408) · [Before (L19449-L19450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19449-L19450)

```diff
-                       const St = (0, qN.f)(Bt),
-                         Nt = new RegExp(`^!\\s*([A-Za-z_$][\\w$]*)\\s*(?:\\[\\s*${St}\\s*\\]|\\.has\\(\\s*${St}\\s*\\))$`).exec(kt.cond.trim()),
+                       const sZ = (0, TG.d)(QZ),
+                         GZ = new RegExp(`^!\\s*([A-Za-z_$][\\w$]*)\\s*(?:\\[\\s*${sZ}\\s*\\]|\\.has\\(\\s*${sZ}\\s*\\))$`).exec(aZ.cond.trim()),
```

#### 1826. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19453-L19454` → after: `L19411-L19412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19411-L19412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19411-L19412) · [Before (L19453-L19454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19453-L19454)

```diff
-                       const Lt = (0, qN.f)(gt),
-                         Yt = new RegExp(`^${Lt}\\s*(?:\\[\\s*${St}\\s*\\]\\s*=(?!=)\\s*true|\\.add\\(\\s*${St}\\s*\\))\\s*;?$`),
+                       const yZ = (0, TG.d)(pZ),
+                         rZ = new RegExp(`^${yZ}\\s*(?:\\[\\s*${sZ}\\s*\\]\\s*=(?!=)\\s*true|\\.add\\(\\s*${sZ}\\s*\\))\\s*;?$`),
```

#### 1827. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19479` → after: `L19437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19437) · [Before (L19479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19479)

```diff
-                       return dt.map((tt => xt && !tt.endsWith("}") ? `${tt};` : tt)).join("\n")
+                       return gZ.map((ZZ => IZ && !ZZ.endsWith("}") ? `${ZZ};` : ZZ)).join("\n")
```

#### 1828. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19486` → after: `L19444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19444) · [Before (L19486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19486)

```diff
-                         Lt = new RegExp(`^${(0,qN.f)(rt)}\\s*\\[\\s*([A-Za-z_$][\\w$]*)\\s*\\]\\s*\\.\\s*([A-Za-z_$][\\w$]*)`);
+                         yZ = new RegExp(`^${(0,TG.d)(fZ)}\\s*\\[\\s*([A-Za-z_$][\\w$]*)\\s*\\]\\s*\\.\\s*([A-Za-z_$][\\w$]*)`);
```

#### 1829. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19501` → after: `L19459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19459) · [Before (L19501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19501)

```diff
-                       if (null === Yt || null === Dt || !dt || kt.has(Dt) || (null !== (St = Bt.declaredNames) && void 0 !== St ? St : []).includes(Dt) || aw(Nt, Dt).length > 0) return null;
+                       if (null === rZ || null === NZ || !gZ || aZ.has(NZ) || (null !== (sZ = QZ.declaredNames) && void 0 !== sZ ? sZ : []).includes(NZ) || tc(GZ, NZ).length > 0) return null;
```

#### 1830. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19506` → after: `L19464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19464) · [Before (L19506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19506)

```diff
-                         xt += `${tt.slice(nt,Ut)}${Dt}[${Yt}]`, nt = Ut + rt[0].length
+                         IZ += `${ZZ.slice(CZ,KZ)}${NZ}[${rZ}]`, CZ = KZ + fZ[0].length
```

#### 1831. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19525` → after: `L19483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19483) · [Before (L19525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19525)

```diff
-                             St = new Set((null !== (Bt = rt.functions) && void 0 !== Bt ? Bt : []).map((tt => {
+                             sZ = new Set((null !== (QZ = fZ.functions) && void 0 !== QZ ? QZ : []).map((ZZ => {
```

#### 1832. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19536` → after: `L19494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19494) · [Before (L19536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19536)

```diff
-                             })) || Object.hasOwn(fY.t, tt))),
+                             })) || Object.hasOwn(cr.w, ZZ))),
```

#### 1833. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19550` → after: `L19508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19508) · [Before (L19550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19550)

```diff
-                             Nt = new Set(null !== (kt = Bt.declaredNames) && void 0 !== kt ? kt : []),
+                             GZ = new Set(null !== (aZ = QZ.declaredNames) && void 0 !== aZ ? aZ : []),
```

#### 1834. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19553` → after: `L19511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19511) · [Before (L19553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19553)

```diff
-                             Yt = new Set((0, zN.d)(St, Ym, zN.m).map((tt => {
+                             rZ = new Set((0, RG.h)(sZ, rM, RG.o).map((ZZ => {
```

#### 1835. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19612` → after: `L19570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19570) · [Before (L19612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19612)

```diff
-                       const ft = new Set([...Nt, ...null !== (kt = Bt.declaredNames) && void 0 !== kt ? kt : []]);
+                       const zZ = new Set([...GZ, ...null !== (aZ = QZ.declaredNames) && void 0 !== aZ ? aZ : []]);
```

#### 1836. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19671` → after: `L19629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19629) · [Before (L19671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19671)

```diff
-                       return null !== (gt = null === (Lt = [...[...tt.callbacks, ...null !== (kt = tt.functions) && void 0 !== kt ? kt : []].map((tt => {
+                       return null !== (pZ = null === (yZ = [...[...ZZ.callbacks, ...null !== (aZ = ZZ.functions) && void 0 !== aZ ? aZ : []].map((ZZ => {
```

#### 1837. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19676` → after: `L19634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19634) · [Before (L19676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19676)

```diff
-                       })), ...[...tt.constants, ...null !== (St = tt.messages) && void 0 !== St ? St : [], ...null !== (Nt = tt.calls) && void 0 !== Nt ? Nt : []].map((tt => {
+                       })), ...[...ZZ.constants, ...null !== (sZ = ZZ.messages) && void 0 !== sZ ? sZ : [], ...null !== (GZ = ZZ.calls) && void 0 !== GZ ? GZ : []].map((ZZ => {
```

#### 1838. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19681` → after: `L19639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19639) · [Before (L19681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19681)

```diff
-                       }))].find((tt => void 0 !== tt && tt.source === rt && tt.line === Bt))) || void 0 === Lt ? void 0 : Lt.text) && void 0 !== gt ? gt : null
+                       }))].find((ZZ => void 0 !== ZZ && ZZ.source === fZ && ZZ.line === QZ))) || void 0 === yZ ? void 0 : yZ.text) && void 0 !== pZ ? pZ : null
```

#### 1839. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19726` → after: `L19684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19684) · [Before (L19726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19726)

```diff
-                     var bm = Bt(9846);
+                     var eM = QZ(10116);
```

#### 1840. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19742` → after: `L19700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19700) · [Before (L19742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19742)

```diff
-                       ym = `(\\d+|${Object.keys(mm).join("|")})`;
+                       XM = `(\\d+|${Object.keys(MM).join("|")})`;
```

#### 1841. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19746` → after: `L19704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19704) · [Before (L19746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19746)

```diff
-                       return null !== (rt = mm[tt.toLowerCase()]) && void 0 !== rt ? rt : Number(tt)
+                       return null !== (fZ = MM[ZZ.toLowerCase()]) && void 0 !== fZ ? fZ : Number(ZZ)
```

#### 1842. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19786` → after: `L19744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19744) · [Before (L19786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19786)

```diff
-                         const dt = /^(\d+) min$/.exec(null !== (St = Dt[1]) && void 0 !== St ? St : "");
+                         const gZ = /^(\d+) min$/.exec(null !== (sZ = NZ[1]) && void 0 !== sZ ? sZ : "");
```

#### 1843. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19790` → after: `L19748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19748) · [Before (L19790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19790)

```diff
-                             const Bt = /^(\d+(?:\.\d+)?)%$/.exec(null !== (rt = Dt[tt]) && void 0 !== rt ? rt : "");
+                             const QZ = /^(\d+(?:\.\d+)?)%$/.exec(null !== (fZ = NZ[ZZ]) && void 0 !== fZ ? fZ : "");
```

#### 1844. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19798` → after: `L19756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19756) · [Before (L19798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19798)

```diff
-                           left: null !== (Nt = xt(kt.left)) && void 0 !== Nt ? Nt : 100 - nt,
+                           left: null !== (GZ = IZ(aZ.left)) && void 0 !== GZ ? GZ : 100 - CZ,
```

#### 1845. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19816` → after: `L19774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19774) · [Before (L19816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19816)

```diff
-                       qm = new RegExp(`\\b(?:(${Am})\\s+)?(?:the\\s+)?(first[\\s-]+)?${ym}[\\s-]*(?:minutes?|mins?)\\b(\\s+or\\s+(?:more|longer))?(\\s+mark\\b)?`, "gi");
+                       YM = new RegExp(`\\b(?:(${DM})\\s+)?(?:the\\s+)?(first[\\s-]+)?${XM}[\\s-]*(?:minutes?|mins?)\\b(\\s+or\\s+(?:more|longer))?(\\s+mark\\b)?`, "gi");
```

#### 1846. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19819` → after: `L19777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19777) · [Before (L19819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19819)

```diff
-                       return void 0 !== tt[1] || void 0 !== tt[2] || /^the\s/i.test(tt[0]) || !(0, zN.b)(tt, "\\d.,")
+                       return void 0 !== ZZ[1] || void 0 !== ZZ[2] || /^the\s/i.test(ZZ[0]) || !(0, RG.e)(ZZ, "\\d.,")
```

#### 1847. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19821-L19822` → after: `L19779-L19780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19779-L19780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19779-L19780) · [Before (L19821-L19822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19821-L19822)

```diff
-                     const lm = new RegExp(`\\b(?:(${Am}|during)\\s+)?(?:the\\s+|that\\s+|your\\s+)?first[\\s-]+minute\\b`, "gi"),
-                       om = new RegExp(`\\b(?:(${Am})\\s+)?minute\\s+${ym}\\b(?!\\s?%)`, "gi");
+                     const FM = new RegExp(`\\b(?:(${DM}|during)\\s+)?(?:the\\s+|that\\s+|your\\s+)?first[\\s-]+minute\\b`, "gi"),
+                       TM = new RegExp(`\\b(?:(${DM})\\s+)?minute\\s+${XM}\\b(?!\\s?%)`, "gi");
```

#### 1848. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19831` → after: `L19789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19789) · [Before (L19831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19831)

```diff
-                           return (0, zN.d)(tt, qm, zm)
+                           return (0, RG.h)(ZZ, YM, OM)
```

#### 1849. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19834` → after: `L19792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19792) · [Before (L19834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19834)

```diff
-                         const tt = null !== (Bt = Nt[1]) && void 0 !== Bt ? Bt : "";
+                         const ZZ = null !== (QZ = GZ[1]) && void 0 !== QZ ? QZ : "";
```

#### 1850. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19847` → after: `L19805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19805) · [Before (L19847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19847)

```diff
-                         const tt = null !== (kt = Nt[1]) && void 0 !== kt ? kt : "";
+                         const ZZ = null !== (aZ = GZ[1]) && void 0 !== aZ ? aZ : "";
```

#### 1851. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19860` → after: `L19818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19818) · [Before (L19860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19860)

```diff
-                         const tt = null !== (St = Nt[1]) && void 0 !== St ? St : "";
+                         const ZZ = null !== (sZ = GZ[1]) && void 0 !== sZ ? sZ : "";
```

#### 1852. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19880` → after: `L19838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19838) · [Before (L19880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19880)

```diff
-                       return null !== (Bt = null === St || void 0 === St ? void 0 : St[1]) && void 0 !== Bt ? Bt : null
+                       return null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ[1]) && void 0 !== QZ ? QZ : null
```

#### 1853. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19885` → after: `L19843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19843) · [Before (L19885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19885)

```diff
-                       const Bt = tt.get(gr.i),
+                       const QZ = ZZ.get(Gf.j),
```

#### 1854. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19897` → after: `L19855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19855) · [Before (L19897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19897)

```diff
-                       const [kt] = (0, qN.Q)(tt, rt, Bt);
+                       const [aZ] = (0, TG.K)(ZZ, fZ, QZ);
```

#### 1855. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19910` → after: `L19868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19868) · [Before (L19910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19910)

```diff
-                       return 0 === rt.size ? [] : (0, zN.d)(tt, ry, (0, zN.l)("\\w.,")).flatMap((St => {
+                       return 0 === fZ.size ? [] : (0, RG.h)(ZZ, ZX, (0, RG.k)("\\w.,")).flatMap((sZ => {
```

#### 1856. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19916` → after: `L19874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19874) · [Before (L19916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19916)

```diff
-                           xt = Dt ? 100 * Number(St[2]) / dt : Number(St[1]),
+                           IZ = NZ ? 100 * Number(sZ[2]) / gZ : Number(sZ[1]),
```

#### 1857. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19954` → after: `L19912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19912) · [Before (L19954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19954)

```diff
-                         const ct = null !== (Nt = null !== (gt = Rm(Wt, !1)) && void 0 !== gt ? gt : Rm(it, !0)) && void 0 !== Nt ? Nt : Qt.side;
+                         const LZ = null !== (GZ = null !== (pZ = wM(qZ, !1)) && void 0 !== pZ ? pZ : wM(uZ, !0)) && void 0 !== GZ ? GZ : JZ.side;
```

#### 1858. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19956` → after: `L19914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19914) · [Before (L19956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19956)

```diff
-                         const [bt, mt] = (0, qN.Q)(tt, Lt, Yt);
+                         const [eZ, MZ] = (0, TG.K)(ZZ, yZ, rZ);
```

#### 1859. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19968` → after: `L19926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19926) · [Before (L19968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19968)

```diff
-                           text: Dt ? `${Vt} ${St[0].replace(/^\d+\s+/,"")}` : `${Ct}%`
+                           text: NZ ? `${HZ} ${sZ[0].replace(/^\d+\s+/,"")}` : `${iZ}%`
```

#### 1860. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19974-L19977` → after: `L19932-L19935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19932-L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19932-L19935) · [Before (L19974-L19977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19974-L19977)

```diff
-                       Zy = new RegExp(`\\bthe earliest is (.+?) \\((${fy}) min\\)`),
-                       Xy = new RegExp(`^(?:and )?(.+?) \\((${fy}) min\\)$`),
-                       Qy = new RegExp(`\\btook a median (${fy}) min from (.+?) to (.+?)\\.(?:\\s|$)`, "g"),
-                       wy = new RegExp(`\\bMedian time between: (${fy}) min\\b`),
+                       hX = new RegExp(`\\bthe earliest is (.+?) \\((${qX}) min\\)`),
+                       oX = new RegExp(`^(?:and )?(.+?) \\((${qX}) min\\)$`),
+                       nX = new RegExp(`\\btook a median (${qX}) min from (.+?) to (.+?)\\.(?:\\s|$)`, "g"),
+                       JX = new RegExp(`\\bMedian time between: (${qX}) min\\b`),
```

#### 1861. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19983` → after: `L19941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19941) · [Before (L19983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19983)

```diff
-                       return (0, KY.n)(tt).trim().toLowerCase()
+                       return (0, br.k)(ZZ).trim().toLowerCase()
```

#### 1862. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19993` → after: `L19951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19951) · [Before (L19993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19993)

```diff
-                           const gt = null !== (St = Bt.get(Py(tt))) && void 0 !== St ? St : tt.trim();
+                           const pZ = null !== (sZ = QZ.get(WX(ZZ))) && void 0 !== sZ ? sZ : ZZ.trim();
```

#### 1863. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L19995-L19996` → after: `L19953-L19954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19953-L19954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19953-L19954) · [Before (L19995-L19996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L19995-L19996)

```diff
-                           const Lt = null !== (Nt = rt.get(gt)) && void 0 !== Nt ? Nt : [];
-                           rt.set(gt, Lt.includes(kt) ? Lt : [...Lt, kt])
+                           const yZ = null !== (GZ = fZ.get(pZ)) && void 0 !== GZ ? GZ : [];
+                           fZ.set(pZ, yZ.includes(aZ) ? yZ : [...yZ, aZ])
```

#### 1864. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20012-L20013` → after: `L19970-L19971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19970-L19971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19970-L19971) · [Before (L20012-L20013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20012-L20013)

```diff
-                           const Bt = null === gt ? null : new RegExp(`^(${fy})$`).exec(null !== (Lt = tt[gt.at]) && void 0 !== Lt ? Lt : ""),
-                             kt = null === gt ? "" : null !== (Yt = tt[gt.event]) && void 0 !== Yt ? Yt : "";
+                           const QZ = null === pZ ? null : new RegExp(`^(${qX})$`).exec(null !== (yZ = ZZ[pZ.at]) && void 0 !== yZ ? yZ : ""),
+                             aZ = null === pZ ? "" : null !== (rZ = ZZ[pZ.event]) && void 0 !== rZ ? rZ : "";
```

#### 1865. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20016-L20017` → after: `L19974-L19975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19974-L19975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19974-L19975) · [Before (L20016-L20017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20016-L20017)

```diff
-                             const rt = -1 === gt.value ? "" : null !== (Dt = tt[gt.value]) && void 0 !== Dt ? Dt : "";
-                             Nt("" === rt || "(none)" === rt ? kt : `${kt}: ${rt}`, Number(Bt[1]))
+                             const fZ = -1 === pZ.value ? "" : null !== (NZ = ZZ[pZ.value]) && void 0 !== NZ ? NZ : "";
+                             GZ("" === fZ || "(none)" === fZ ? aZ : `${aZ}: ${fZ}`, Number(QZ[1]))
```

#### 1866. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20030` → after: `L19988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19988) · [Before (L20030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20030)

```diff
-                         for (const St of Ut.matchAll(Qy)) kt.set(`${Py(St[2])} > ${Py(St[3])}`, {
+                         for (const sZ of KZ.matchAll(nX)) aZ.set(`${WX(sZ[2])} > ${WX(sZ[3])}`, {
```

#### 1867. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20041` → after: `L19999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L19999) · [Before (L20041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20041)

```diff
-                             gt = `${Py(tt)} > ${Py(rt)}`;
+                             pZ = `${WX(ZZ)} > ${WX(fZ)}`;
```

#### 1868. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20045` → after: `L20003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20003) · [Before (L20045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20045)

```diff
-                             minutes: null === Nt ? null !== (dt = null === (xt = kt.get(gt)) || void 0 === xt ? void 0 : xt.minutes) && void 0 !== dt ? dt : null : Number(Nt[1])
+                             minutes: null === GZ ? null !== (gZ = null === (IZ = aZ.get(pZ)) || void 0 === IZ ? void 0 : IZ.minutes) && void 0 !== gZ ? gZ : null : Number(GZ[1])
```

#### 1869. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20053-L20054` → after: `L20011-L20012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20011-L20012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20011-L20012) · [Before (L20053-L20054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20053-L20054)

```diff
-                                 kt = (null !== (rt = tt[2]) && void 0 !== rt ? rt : "").split(/,\s*/).map((tt => tt.trim())).filter((tt => "" !== tt && "\u2026" !== tt));
-                               return 0 === kt.length ? [Bt] : kt.map((tt => `${Bt}: ${tt}`))
+                                 aZ = (null !== (fZ = ZZ[2]) && void 0 !== fZ ? fZ : "").split(/,\s*/).map((ZZ => ZZ.trim())).filter((ZZ => "" !== ZZ && "\u2026" !== ZZ));
+                               return 0 === aZ.length ? [QZ] : aZ.map((ZZ => `${QZ}: ${ZZ}`))
```

#### 1870. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20068` → after: `L20026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20026) · [Before (L20068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20068)

```diff
-                       const rt = (0, KY.n)(tt).trim(),
+                       const fZ = (0, br.k)(ZZ).trim(),
```

#### 1871. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20073` → after: `L20031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20031) · [Before (L20073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20073)

```diff
-                       return /^-?\d+$/.test(St) ? [rt, ...(0, qN.N)(kt, St)] : /[a-z]{3}/i.test(St) && !by.test(St) ? [rt, kt, St] : [rt, kt]
+                       return /^-?\d+$/.test(sZ) ? [fZ, ...(0, TG.H)(aZ, sZ)] : /[a-z]{3}/i.test(sZ) && !LX.test(sZ) ? [fZ, aZ, sZ] : [fZ, aZ]
```

#### 1872. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20077` → after: `L20035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20035) · [Before (L20077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20077)

```diff
-                       return `\`?${(0,qN.G)(tt)}\`?(?![\\w]|\\.\\d)`
+                       return `\`?${(0,TG.E)(ZZ)}\`?(?![\\w]|\\.\\d)`
```

#### 1873. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20082` → after: `L20040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20040) · [Before (L20082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20082)

```diff
-                       const St = 10 ** (null !== (Bt = null === (kt = tt.split(".")[1]) || void 0 === kt ? void 0 : kt.length) && void 0 !== Bt ? Bt : 0);
+                       const sZ = 10 ** (null !== (QZ = null === (aZ = ZZ.split(".")[1]) || void 0 === aZ ? void 0 : aZ.length) && void 0 !== QZ ? QZ : 0);
```

#### 1874. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20095-L20096` → after: `L20053-L20054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20053-L20054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20053-L20054) · [Before (L20095-L20096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20095-L20096)

```diff
-                         Lt = null !== (St = null === gt || void 0 === gt ? void 0 : gt[2]) && void 0 !== St ? St : "",
-                         Yt = "1" === Nt ? Lt.replace(/s$/i, "") : /^minute$/i.test(Lt) ? `${Lt}s` : Lt;
+                         yZ = null !== (sZ = null === pZ || void 0 === pZ ? void 0 : pZ[2]) && void 0 !== sZ ? sZ : "",
+                         rZ = "1" === GZ ? yZ.replace(/s$/i, "") : /^minute$/i.test(yZ) ? `${yZ}s` : yZ;
```

#### 1875. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20104` → after: `L20062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20062) · [Before (L20104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20104)

```diff
-                         text: `${Nt}${gt[1]}${Yt}`
+                         text: `${GZ}${pZ[1]}${rZ}`
```

#### 1876. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20112` → after: `L20070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20070) · [Before (L20112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20112)

```diff
-                         return Bt.has(Py(rt)) ? kt : []
+                         return QZ.has(WX(fZ)) ? aZ : []
```

#### 1877. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20116` → after: `L20074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20074) · [Before (L20116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20116)

```diff
-                       uy = `(?:${Ty}+(?:event|events|timing|time|purchase|purchases|rescue|rescues|death|deaths|kill|kills|quickly|early|usually|first|often|only|typically|then|now|already|is|are|was))*`,
+                       UX = `(?:${PX}+(?:event|events|timing|time|purchase|purchases|rescue|rescues|death|deaths|kill|kills|quickly|early|usually|first|often|only|typically|then|now|already|is|are|was))*`,
```

#### 1878. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20118-L20119` → after: `L20076-L20077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20076-L20077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20076-L20077) · [Before (L20118-L20119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20118-L20119)

```diff
-                       Ay = new RegExp(`^${uy}${Ty}+(?:happens?|happened|fires?|fired|triggers?|triggered|comes?|came|occurs?|occurred|logged|starts?|started|begins?|began|arrives?|averages?|bought|reached|rescued|collected|shows up)(?:${Ty}+(?:quickly|early))?(?:${Ty}+(?:at|aroun … [truncated]
-                       qy = new RegExp(`^${uy}${Ty}+(?:at|around|about)${Ty}+$`, "i"),
+                       VX = new RegExp(`^${UX}${PX}+(?:happens?|happened|fires?|fired|triggers?|triggered|comes?|came|occurs?|occurred|logged|starts?|started|begins?|began|arrives?|averages?|bought|reached|rescued|collected|shows up)(?:${PX}+(?:quickly|early))?(?:${PX}+(?:at|aroun … [truncated]
+                       DX = new RegExp(`^${UX}${PX}+(?:at|around|about)${PX}+$`, "i"),
```

#### 1879. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20121` → after: `L20079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20079) · [Before (L20121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20121)

```diff
-                       ly = new RegExp(`^(?:(${fy})[\\s-]*(?:minutes?|mins?|min)\\b|minute\\s+(${fy})\\b)`, "i"),
+                       OX = new RegExp(`^(?:(${qX})[\\s-]*(?:minutes?|mins?|min)\\b|minute\\s+(${qX})\\b)`, "i"),
```

#### 1880. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20123-L20124` → after: `L20081-L20082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20081-L20082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20081-L20082) · [Before (L20123-L20124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20123-L20124)

```diff
-                       ey = new RegExp(`^(\\s*\\(\\s*(?:(?:avg\\.?|average)(?:\\s+time)?|about|around|at|~)?\\s*)(${fy})\\s*(?:minutes?|mins?|min)\\s*(?:in|into a game|avg|average|on average)?\\s*\\)`, "i"),
-                       Hy = new RegExp(`(${fy})[\\s-]*(?:minutes?|mins?|min)\\s+(?:to|until)\\s+(?:reach\\s+|get\\s+)?(?:the\\s+)?[*\`]*$`, "i"),
+                       TX = new RegExp(`^(\\s*\\(\\s*(?:(?:avg\\.?|average)(?:\\s+time)?|about|around|at|~)?\\s*)(${qX})\\s*(?:minutes?|mins?|min)\\s*(?:in|into a game|avg|average|on average)?\\s*\\)`, "i"),
+                       RX = new RegExp(`(${qX})[\\s-]*(?:minutes?|mins?|min)\\s+(?:to|until)\\s+(?:reach\\s+|get\\s+)?(?:the\\s+)?[*\`]*$`, "i"),
```

#### 1881. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20130` → after: `L20088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20088) · [Before (L20130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20130)

```diff
-                       tF = new RegExp(`(${fy})[\\s-]*(?:minutes?|mins?|min)\\b(?:\\s+(?:gap|wait))?\\s+(?:between|from)\\s+$`, "i"),
+                       BX = new RegExp(`(${qX})[\\s-]*(?:minutes?|mins?|min)\\b(?:\\s+(?:gap|wait))?\\s+(?:between|from)\\s+$`, "i"),
```

#### 1882. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20132` → after: `L20090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20090) · [Before (L20132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20132)

```diff
-                       BF = new RegExp(`^\\s*\\(?\\s*(?:currently|now|is|takes?|took|was|from the current)?\\s*(?:a median of|about|around|roughly)?\\s*(${fy})[\\s-]*(?:minutes?|mins?|min)\\b`, "i");
+                       fd = new RegExp(`^\\s*\\(?\\s*(?:currently|now|is|takes?|took|was|from the current)?\\s*(?:a median of|about|around|roughly)?\\s*(${qX})[\\s-]*(?:minutes?|mins?|min)\\b`, "i");
```

#### 1883. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20145` → after: `L20103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20103) · [Before (L20145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20145)

```diff
-                           xt = 1 === (null === Yt || void 0 === Yt ? void 0 : Yt.events.length) ? Yt.events[0] : null !== Dt && null !== dt ? `${dt[1]}: ${Dt[1]}` : null;
+                           IZ = 1 === (null === rZ || void 0 === rZ ? void 0 : rZ.events.length) ? rZ.events[0] : null !== NZ && null !== gZ ? `${gZ[1]}: ${NZ[1]}` : null;
```

#### 1884. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20147` → after: `L20105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20105) · [Before (L20147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20147)

```diff
-                         const nt = null !== (kt = null === Yt || void 0 === Yt ? void 0 : Yt.end) && void 0 !== kt ? kt : Lt + Dt[0].length,
+                         const CZ = null !== (aZ = null === rZ || void 0 === rZ ? void 0 : rZ.end) && void 0 !== aZ ? aZ : yZ + NZ[0].length,
```

#### 1885. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20179` → after: `L20137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20137) · [Before (L20179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20179)

```diff
-                     const SF = new RegExp(`^[^.,;:!?()\\d]{0,40}?\\b(${fy})[\\s-]*(?:minutes?|mins?|min)\\s+later\\b`, "i");
+                     const sd = new RegExp(`^[^.,;:!?()\\d]{0,40}?\\b(${qX})[\\s-]*(?:minutes?|mins?|min)\\s+later\\b`, "i");
```

#### 1886. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20214` → after: `L20172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20172) · [Before (L20214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20214)

```diff
-                         Lt = null === gt || rt.isOrdered ? gt : Math.abs(gt);
+                         yZ = null === pZ || fZ.isOrdered ? pZ : Math.abs(pZ);
```

#### 1887. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20216` → after: `L20174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20174) · [Before (L20216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20216)

```diff
-                         step: null !== (Bt = null === kt || void 0 === kt ? void 0 : kt.minutes) && void 0 !== Bt ? Bt : null,
+                         step: null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ.minutes) && void 0 !== QZ ? QZ : null,
```

#### 1888. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20236-L20237` → after: `L20194-L20195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20194-L20195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20194-L20195) · [Before (L20236-L20237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20236-L20237)

```diff
-                         const Ut = Number(null !== (kt = null !== (St = nt[1]) && void 0 !== St ? St : nt[3]) && void 0 !== kt ? kt : 0),
-                           Mt = Number(null !== (Nt = null !== (gt = nt[2]) && void 0 !== gt ? gt : nt[4]) && void 0 !== Nt ? Nt : 1),
+                         const KZ = Number(null !== (aZ = null !== (sZ = CZ[1]) && void 0 !== sZ ? sZ : CZ[3]) && void 0 !== aZ ? aZ : 0),
+                           vZ = Number(null !== (GZ = null !== (pZ = CZ[2]) && void 0 !== pZ ? pZ : CZ[4]) && void 0 !== GZ ? GZ : 1),
```

#### 1889. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20260-L20261` → after: `L20218-L20219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20218-L20219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20218-L20219) · [Before (L20260-L20261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20260-L20261)

```diff
-                                 St = null !== (kt = Bt.get(tt)) && void 0 !== kt ? kt : [];
-                               Bt.set(tt, St.includes(gt) ? St : [...St, gt])
+                                 sZ = null !== (aZ = QZ.get(ZZ)) && void 0 !== aZ ? aZ : [];
+                               QZ.set(ZZ, sZ.includes(pZ) ? sZ : [...sZ, pZ])
```

#### 1890. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20267` → after: `L20225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20225) · [Before (L20267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20267)

```diff
-                             for (const rt of (0, zN.d)(tt, new RegExp(Fy(gt), "gi"), (0, zN.l)("\\w`"))) {
+                             for (const fZ of (0, RG.h)(ZZ, new RegExp(XX(pZ), "gi"), (0, RG.k)("\\w`"))) {
```

#### 1891. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20285` → after: `L20243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20243) · [Before (L20285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20285)

```diff
-                         const Lt = null !== Bt && void 0 !== Bt ? Bt : St;
+                         const yZ = null !== QZ && void 0 !== QZ ? QZ : sZ;
```

#### 1892. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20304` → after: `L20262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20262) · [Before (L20304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20304)

```diff
-                               Lt = new RegExp(`^${uy}`, "i").exec(gt)[0],
+                               yZ = new RegExp(`^${UX}`, "i").exec(pZ)[0],
```

#### 1893. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20318` → after: `L20276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20276) · [Before (L20318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20318)

```diff
-                             const Dt = (0, zN.d)(tt.slice(0, rt.start), Hy, (0, zN.l)("\\w."))[0];
+                             const NZ = (0, RG.h)(ZZ.slice(0, fZ.start), RX, (0, RG.k)("\\w."))[0];
```

#### 1894. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20334` → after: `L20292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20292) · [Before (L20334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20334)

```diff
-                               Ut = xt || nt ? new RegExp(`^${Ty}*`).exec(gt.slice(dt.length))[0] : null,
+                               KZ = IZ || CZ ? new RegExp(`^${PX}*`).exec(pZ.slice(gZ.length))[0] : null,
```

#### 1895. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20337` → after: `L20295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20295) · [Before (L20337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20337)

```diff
-                             const it = null !== (kt = Mt[1]) && void 0 !== kt ? kt : Mt[2],
+                             const uZ = null !== (aZ = vZ[1]) && void 0 !== aZ ? aZ : vZ[2],
```

#### 1896. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20340` → after: `L20298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20298) · [Before (L20340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20340)

```diff
-                               Kt = null !== (St = null === (Nt = oy.exec(tt.slice(Wt + Mt[0].length))) || void 0 === Nt ? void 0 : Nt[0]) && void 0 !== St ? St : "";
+                               hZ = null !== (sZ = null === (GZ = FX.exec(ZZ.slice(qZ + vZ[0].length))) || void 0 === GZ ? void 0 : GZ[0]) && void 0 !== sZ ? sZ : "";
```

#### 1897. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20364` → after: `L20322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20322) · [Before (L20364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20364)

```diff
-                           [dt] = (0, qN.Q)(tt, Yt.start, Yt.end),
+                           [gZ] = (0, TG.K)(ZZ, rZ.start, rZ.end),
```

#### 1898. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20383` → after: `L20341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20341) · [Before (L20383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20383)

```diff
-                       return (0, zN.d)(tt, fF, ZF)
+                       return (0, RG.h)(ZZ, zd, od)
```

#### 1899. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20395` → after: `L20353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20353) · [Before (L20395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20395)

```diff
-                         St = null !== (rt = null === (Bt = /^[a-z_]+/i.exec(kt)) || void 0 === Bt ? void 0 : Bt[0].toLowerCase()) && void 0 !== rt ? rt : "";
+                         sZ = null !== (fZ = null === (QZ = /^[a-z_]+/i.exec(aZ)) || void 0 === QZ ? void 0 : QZ[0].toLowerCase()) && void 0 !== fZ ? fZ : "";
```

#### 1900. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20400` → after: `L20358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20358) · [Before (L20400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20400)

```diff
-                       return (0, zN.d)(tt, UF, (0, zN.l)("\\w.,:/-")).map((tt => Number(tt[1].replace(/,/g, ""))))
+                       return (0, RG.h)(ZZ, Kd, (0, RG.k)("\\w.,:/-")).map((ZZ => Number(ZZ[1].replace(/,/g, ""))))
```

#### 1901. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20408` → after: `L20366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20366) · [Before (L20408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20408)

```diff
-                       for (const St of (0, zN.d)(tt, hF, zN.n)) {
+                       for (const sZ of (0, RG.h)(ZZ, bd, RG.p)) {
```

#### 1902. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20427` → after: `L20385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20385) · [Before (L20427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20427)

```diff
-                       for (const it of (0, zN.d)(tt, PF, zN.n)) {
+                       for (const uZ of (0, RG.h)(ZZ, Sd, RG.p)) {
```

#### 1903. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20429` → after: `L20387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20387) · [Before (L20429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20429)

```diff
-                         const rt = Number(`${it[1].replace(/,/g,"")}${null!==(nt=it[2])&&void 0!==nt?nt:""}`);
+                         const fZ = Number(`${uZ[1].replace(/,/g,"")}${null!==(CZ=uZ[2])&&void 0!==CZ?CZ:""}`);
```

#### 1904. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20433` → after: `L20391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20391) · [Before (L20433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20433)

```diff
-                             kt = null !== (Ut = xt.get(rt)) && void 0 !== Ut ? Ut : new Set;
+                             aZ = null !== (KZ = IZ.get(fZ)) && void 0 !== KZ ? KZ : new Set;
```

#### 1905. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20445` → after: `L20403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20403) · [Before (L20445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20445)

```diff
-                             mF(Dt.has(St) ? rt : Lt ? Bt : kt, bF(tt))
+                             Md(NZ.has(sZ) ? fZ : yZ ? QZ : aZ, ed(ZZ))
```

#### 1906. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20452` → after: `L20410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20410) · [Before (L20452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20452)

```diff
-                         for (const St of (0, zN.r)(it, /\s+(?=[A-Z])/g, (0, zN.p)(".;"))) MF.test(St) ? xt = !0 : iF.test(St) && (xt = !1, Lt = !0), xt ? (mF(rt, bF(St.replace(WF, " "))), mF(Bt, [...St.matchAll(WF)].flatMap((tt => bF(tt[0]))))) : (mF(rt, XF(St).flatMap((tt => bF( … [truncated]
+                         for (const sZ of (0, RG.t)(uZ, /\s+(?=[A-Z])/g, (0, RG.q)(".;"))) vd.test(sZ) ? IZ = !0 : ud.test(sZ) && (IZ = !1, yZ = !0), IZ ? (Md(fZ, ed(sZ.replace(qd, " "))), Md(QZ, [...sZ.matchAll(qd)].flatMap((ZZ => ed(ZZ[0]))))) : (Md(fZ, nd(sZ).flatMap((ZZ => ed( … [truncated]
```

#### 1907. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20498` → after: `L20456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20456) · [Before (L20498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20498)

```diff
-                         dt = 1 === (null !== (Nt = tt.match(/\u2192/g)) && void 0 !== Nt ? Nt : []).length ? zF.exec(tt) : null,
+                         gZ = 1 === (null !== (GZ = ZZ.match(/\u2192/g)) && void 0 !== GZ ? GZ : []).length ? Fd.exec(ZZ) : null,
```

#### 1908. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20501` → after: `L20459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20459) · [Before (L20501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20501)

```diff
-                           return null !== (tt = null !== (rt = null === (Bt = qF.exec(Dt)) || void 0 === Bt || null === (kt = Bt[1]) || void 0 === kt ? void 0 : kt.trim()) && void 0 !== rt ? rt : null === dt || void 0 === dt || null === (St = dt[1]) || void 0 === St ? void 0 : St … [truncated]
+                           return null !== (ZZ = null !== (fZ = null === (QZ = Od.exec(NZ)) || void 0 === QZ || null === (aZ = QZ[1]) || void 0 === aZ ? void 0 : aZ.trim()) && void 0 !== fZ ? fZ : null === gZ || void 0 === gZ || null === (sZ = gZ[1]) || void 0 === sZ ? void 0 : sZ … [truncated]
```

#### 1909. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20514` → after: `L20472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20472) · [Before (L20514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20514)

```diff
-                         const tt = null !== (Ut = null === (Mt = [...gt.matchAll(CF)].at(-1)) || void 0 === Mt || null === (it = Mt[1]) || void 0 === it ? void 0 : it.trim()) && void 0 !== Ut ? Ut : null;
+                         const ZZ = null !== (KZ = null === (vZ = [...pZ.matchAll(Pd)].at(-1)) || void 0 === vZ || null === (uZ = vZ[1]) || void 0 === uZ ? void 0 : uZ.trim()) && void 0 !== KZ ? KZ : null;
```

#### 1910. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20529` → after: `L20487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20487) · [Before (L20529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20529)

```diff
-                           from: null !== (ft = null === dt || void 0 === dt || null === (Kt = dt[1]) || void 0 === Kt ? void 0 : Kt.trim()) && void 0 !== ft ? ft : null,
+                           from: null !== (zZ = null === gZ || void 0 === gZ || null === (hZ = gZ[1]) || void 0 === hZ ? void 0 : hZ.trim()) && void 0 !== zZ ? zZ : null,
```

#### 1911. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20546` → after: `L20504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20504) · [Before (L20546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20546)

```diff
-                         const tt = null !== (Qt = null !== (wt = null === (ht = Xt[2]) || void 0 === ht ? void 0 : ht.trim()) && void 0 !== wt ? wt : null === (Ot = [...gt.matchAll(CF)].at(-1)) || void 0 === Ot || null === (jt = Ot[1]) || void 0 === jt ? void 0 : jt.trim()) && vo … [truncated]
+                         const ZZ = null !== (JZ = null !== (cZ = null === (bZ = nZ[2]) || void 0 === bZ ? void 0 : bZ.trim()) && void 0 !== cZ ? cZ : null === (AZ = [...pZ.matchAll(Pd)].at(-1)) || void 0 === AZ || null === (WZ = AZ[1]) || void 0 === WZ ? void 0 : WZ.trim()) && vo … [truncated]
```

#### 1912. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20584` → after: `L20542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20542) · [Before (L20584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20584)

```diff
-                           for (const tt of (0, zN.d)(Yt, pF, zN.n)) {
+                           for (const ZZ of (0, RG.h)(rZ, Ed, RG.p)) {
```

#### 1913. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20586` → after: `L20544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20544) · [Before (L20586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20586)

```diff
-                             const Nt = Yt.startsWith("|") && null !== (gt = St[Yt.slice(0, tt.index).split("|").length - 1]) && void 0 !== gt ? gt : "",
+                             const GZ = rZ.startsWith("|") && null !== (pZ = sZ[rZ.slice(0, ZZ.index).split("|").length - 1]) && void 0 !== pZ ? pZ : "",
```

#### 1914. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20589` → after: `L20547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20547) · [Before (L20589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20589)

```diff
-                             if (rt.set(dt, [...null !== (Lt = rt.get(dt)) && void 0 !== Lt ? Lt : [], Dt]), "players" === Dt.noun && null !== Dt.step)
+                             if (fZ.set(gZ, [...null !== (yZ = fZ.get(gZ)) && void 0 !== yZ ? yZ : [], NZ]), "players" === NZ.noun && null !== NZ.step)
```

#### 1915. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20605-L20607` → after: `L20563-L20565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20563-L20565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20563-L20565) · [Before (L20605-L20607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20605-L20607)

```diff
-                       Bp = new RegExp(`^(\\s+of\\s+)(${rp})(players|people)\\b(?!['\u2019])`, "i"),
-                       kp = new RegExp(`^(\\s+of\\s+)(${rp})(sessions|plays)\\b(?!['\u2019])`, "i"),
-                       Sp = new RegExp(`^(\\s+)(${rp})(players|people|kids)\\b(?!['\u2019])`, "i"),
+                       aE = new RegExp(`^(\\s+of\\s+)(${QE})(players|people)\\b(?!['\u2019])`, "i"),
+                       sE = new RegExp(`^(\\s+of\\s+)(${QE})(sessions|plays)\\b(?!['\u2019])`, "i"),
+                       GE = new RegExp(`^(\\s+)(${QE})(players|people|kids)\\b(?!['\u2019])`, "i"),
```

#### 1916. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20613-L20615` → after: `L20571-L20573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20571-L20573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20571-L20573) · [Before (L20613-L20615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20613-L20615)

```diff
-                         [new RegExp(`^(\\s+)(?:who\\s+)?(?:stay|play)${Np}`, "i"), "last", "stayed"],
-                         [new RegExp(`^(\\s+)(?:who\\s+)?(?:stayed|played)${Np}`, "i"), "lasted", "stayed"],
-                         [new RegExp(`^(\\s+)(?:staying|playing|continuing to play)${Np}`, "i"), "lasting", "stayed"],
+                         [new RegExp(`^(\\s+)(?:who\\s+)?(?:stay|play)${pE}`, "i"), "last", "stayed"],
+                         [new RegExp(`^(\\s+)(?:who\\s+)?(?:stayed|played)${pE}`, "i"), "lasted", "stayed"],
+                         [new RegExp(`^(\\s+)(?:staying|playing|continuing to play)${pE}`, "i"), "lasting", "stayed"],
```

#### 1917. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20630-L20635` → after: `L20588-L20593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20588-L20593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20588-L20593) · [Before (L20630-L20635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20630-L20635)

```diff
-                       return `${tt.split(/[\s:]+/).filter((tt=>""!==tt)).map(qN.i).join("[`:\\s]+")}(?![\\w])`}function Mp(tt,rt,Bt){return(0,zN.d)(tt,new RegExp(Up(rt),Bt),(0,zN.l)("\\w"))}function ip(tt,rt){return Mp(tt,rt,"i").length>0}function Wp(tt,rt){const Bt=Mp(rt,tt,"gi" … [truncated]
-                       "===rt[tt.index-1]&&"
-                       `"===rt[tt.index+tt[0].length])(tt)));if(void 0!==kt)return kt[0];if(void 0!==Bt[0])return`\
-                       `${Bt[0][0]}\``;
-                       const St = /^(.+?):\s*(\d+)$/.exec(tt);
-                       return null === St ? `\`${tt}\`` : `${St[1]} ${St[2]}`
+                       return `${ZZ.split(/[\s:]+/).filter((ZZ=>""!==ZZ)).map(TG.e).join("[`:\\s]+")}(?![\\w])`}function uE(ZZ,fZ,QZ){return(0,RG.h)(ZZ,new RegExp(vE(fZ),QZ),(0,RG.k)("\\w"))}function qE(ZZ,fZ){return uE(ZZ,fZ,"i").length>0}function zE(ZZ,fZ){const QZ=uE(fZ,ZZ,"gi" … [truncated]
+                       "===fZ[ZZ.index-1]&&"
+                       `"===fZ[ZZ.index+ZZ[0].length])(ZZ)));if(void 0!==aZ)return aZ[0];if(void 0!==QZ[0])return`\
+                       `${QZ[0][0]}\``;
+                       const sZ = /^(.+?):\s*(\d+)$/.exec(ZZ);
+                       return null === sZ ? `\`${ZZ}\`` : `${sZ[1]} ${sZ[2]}`
```

#### 1918. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20638-L20644` → after: `L20596-L20602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20596-L20602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20596-L20602) · [Before (L20638-L20644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20638-L20644)

```diff
-                     function fp(tt, rt) {
-                       var Bt, kt;
-                       const St = 10 ** (null !== (Bt = null === (kt = rt.split(".")[1]) || void 0 === kt ? void 0 : kt.length) && void 0 !== Bt ? Bt : 0),
-                         Nt = Math.round(Number(rt) * St);
-                       return [...tt.shares].flatMap((tt => {
-                         let [rt, Bt] = tt;
-                         return Math.round(rt * St) === Nt ? Bt : []
+                     function hE(ZZ, fZ) {
+                       var QZ, aZ;
+                       const sZ = 10 ** (null !== (QZ = null === (aZ = fZ.split(".")[1]) || void 0 === aZ ? void 0 : aZ.length) && void 0 !== QZ ? QZ : 0),
+                         GZ = Math.round(Number(fZ) * sZ);
+                       return [...ZZ.shares].flatMap((ZZ => {
+                         let [fZ, QZ] = ZZ;
+                         return Math.round(fZ * sZ) === GZ ? QZ : []
```

#### 1919. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20648-L20650` → after: `L20606-L20608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20606-L20608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20606-L20608) · [Before (L20648-L20650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20648-L20650)

```diff
-                     function Kp(tt) {
-                       const rt = new Set(tt.map((tt => tt.noun)));
-                       return 1 === rt.size ? [...rt][0] : null
+                     function oE(ZZ) {
+                       const fZ = new Set(ZZ.map((ZZ => ZZ.noun)));
+                       return 1 === fZ.size ? [...fZ][0] : null
```

#### 1920. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20653-L20654` → after: `L20611-L20612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20611-L20612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20611-L20612) · [Before (L20653-L20654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20653-L20654)

```diff
-                     function Zp(tt) {
-                       return tt.toLowerCase().replace(/[`:]/g, " ").replace(/\s+/g, " ").trim()
+                     function nE(ZZ) {
+                       return ZZ.toLowerCase().replace(/[`:]/g, " ").replace(/\s+/g, " ").trim()
```

#### 1921. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20657-L20664` → after: `L20615-L20622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20615-L20622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20615-L20622) · [Before (L20657-L20664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20657-L20664)

```diff
-                     function Xp(tt) {
-                       var rt;
-                       const Bt = tt.flatMap((tt => "players" === tt.noun && null !== tt.step ? [tt.step] : [])),
-                         kt = Bt[0];
-                       if (void 0 === kt || Bt.length < tt.length) return null;
-                       const St = tt => new Set(Bt.flatMap((rt => {
-                           const Bt = tt(rt);
-                           return null === Bt ? [] : [Zp(Bt)]
+                     function JE(ZZ) {
+                       var fZ;
+                       const QZ = ZZ.flatMap((ZZ => "players" === ZZ.noun && null !== ZZ.step ? [ZZ.step] : [])),
+                         aZ = QZ[0];
+                       if (void 0 === aZ || QZ.length < ZZ.length) return null;
+                       const sZ = ZZ => new Set(QZ.flatMap((fZ => {
+                           const QZ = ZZ(fZ);
+                           return null === QZ ? [] : [nE(QZ)]
```

#### 1922. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20666-L20670` → after: `L20624-L20628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20624-L20628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20624-L20628) · [Before (L20666-L20670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20666-L20670)

```diff
-                         Nt = null === (rt = Bt.find((tt => null !== tt.from))) || void 0 === rt ? void 0 : rt.from;
-                       return Bt.every((tt => tt.isLost === kt.isLost && null !== tt.to)) && 1 === St((tt => tt.to)).size && St((tt => tt.from)).size <= 1 ? {
-                         from: null !== Nt && void 0 !== Nt ? Nt : null,
-                         to: kt.to,
-                         isLost: kt.isLost
+                         GZ = null === (fZ = QZ.find((ZZ => null !== ZZ.from))) || void 0 === fZ ? void 0 : fZ.from;
+                       return QZ.every((ZZ => ZZ.isLost === aZ.isLost && null !== ZZ.to)) && 1 === sZ((ZZ => ZZ.to)).size && sZ((ZZ => ZZ.from)).size <= 1 ? {
+                         from: null !== GZ && void 0 !== GZ ? GZ : null,
+                         to: aZ.to,
+                         isLost: aZ.isLost
```

#### 1923. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20674-L20678` → after: `L20632-L20636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20632-L20636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20632-L20636) · [Before (L20674-L20678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20674-L20678)

```diff
-                     function Qp(tt, rt) {
-                       const Bt = tt.filter((tt => "players" === tt.noun && null !== tt.step && [tt.step.from, tt.step.to].some((tt => null !== tt && ip(rt, tt)))));
-                       if (Bt.length > 0) return tt.filter((tt => "players" === tt.noun && null !== tt.step && Bt.some((rt => {
-                         var Bt, kt;
-                         return "players" === rt.noun && Zp(null !== (Bt = rt.step.to) && void 0 !== Bt ? Bt : "") === Zp(null !== (kt = tt.step.to) && void 0 !== kt ? kt : "")
+                     function cE(ZZ, fZ) {
+                       const QZ = ZZ.filter((ZZ => "players" === ZZ.noun && null !== ZZ.step && [ZZ.step.from, ZZ.step.to].some((ZZ => null !== ZZ && qE(fZ, ZZ)))));
+                       if (QZ.length > 0) return ZZ.filter((ZZ => "players" === ZZ.noun && null !== ZZ.step && QZ.some((fZ => {
+                         var QZ, aZ;
+                         return "players" === fZ.noun && nE(null !== (QZ = fZ.step.to) && void 0 !== QZ ? QZ : "") === nE(null !== (aZ = ZZ.step.to) && void 0 !== aZ ? aZ : "")
```

#### 1924. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20680-L20682` → after: `L20638-L20640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20638-L20640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20638-L20640) · [Before (L20680-L20682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20680-L20682)

```diff
-                       if (/\b(?:minutes?|min|seconds?)\b/i.test(rt)) {
-                         const rt = tt.filter((tt => "sessions" === tt.noun));
-                         return rt.length > 0 ? rt : tt
+                       if (/\b(?:minutes?|min|seconds?)\b/i.test(fZ)) {
+                         const fZ = ZZ.filter((ZZ => "sessions" === ZZ.noun));
+                         return fZ.length > 0 ? fZ : ZZ
```

#### 1925. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20684` → after: `L20642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20642) · [Before (L20684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20684)

```diff
-                       return tt
+                       return ZZ
```

#### 1926. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20687-L20688` → after: `L20645-L20646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20645-L20646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20645-L20646) · [Before (L20687-L20688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20687-L20688)

```diff
-                     function wp(tt) {
-                       return [...tt.matchAll(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g)].map((tt => [tt.index, tt.index + tt[0].length]))
+                     function bE(ZZ) {
+                       return [...ZZ.matchAll(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g)].map((ZZ => [ZZ.index, ZZ.index + ZZ[0].length]))
```
